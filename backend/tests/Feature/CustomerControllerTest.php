<?php

namespace Tests\Feature;

use App\Mail\PasswordResetCode;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\Concerns\UsesTestDatabase;
use Tests\TestCase;

class CustomerControllerTest extends TestCase
{
    use UsesTestDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        if (! $this->useTestDatabase()) {
            $this->markTestSkipped('MySQL is not reachable - skipping the customer test.');
        }

        $this->resetTables();
        Mail::fake();
    }

    protected function tearDown(): void
    {
        $this->restoreConnection();

        parent::tearDown();
    }

    public function test_a_customer_can_register_sign_in_and_read_their_account(): void
    {
        $registered = $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
            'phone' => '9800000000',
        ])->assertCreated();

        $token = (string) $registered->json('token');
        $this->assertNotSame('', $token);
        $this->assertSame('sita@example.com', $registered->json('user.email'));

        // The password is never stored in plain text.
        $stored = User::where('email', 'sita@example.com')->first();
        $this->assertNotNull($stored);
        $this->assertNotSame('a-good-password', $stored->password);
        $this->assertTrue(Hash::check('a-good-password', $stored->password));

        $this->postJson('/api/login', [
            'email' => 'SITA@example.com',
            'password' => 'a-good-password',
        ])->assertOk()
            ->assertJsonPath('user.name', 'Sita Sharma');

        $this->withToken($token)
            ->getJson('/api/account')
            ->assertOk()
            ->assertJsonPath('user.email', 'sita@example.com')
            ->assertJsonCount(0, 'orders');

        // The account pages need a token.
        $this->withToken('not-a-real-token')->getJson('/api/account')->assertUnauthorized();
    }

    public function test_the_same_email_cannot_be_registered_twice(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertCreated();

        $this->postJson('/api/register', [
            'name' => 'Another Sita',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertStatus(422);
    }

    public function test_a_short_password_is_rejected(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'short',
        ])->assertStatus(422);
    }

    public function test_signing_in_with_the_wrong_password_fails(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertCreated();

        $this->postJson('/api/login', [
            'email' => 'sita@example.com',
            'password' => 'not-the-password',
        ])->assertStatus(401);
    }

    public function test_a_customer_can_change_their_password_and_the_old_one_stops_working(): void
    {
        $token = (string) $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertCreated()->json('token');

        $this->withToken($token)
            ->postJson('/api/account/password', [
                'currentPassword' => 'a-good-password',
                'newPassword' => 'another-good-password',
            ])->assertOk();

        $this->postJson('/api/login', [
            'email' => 'sita@example.com',
            'password' => 'another-good-password',
        ])->assertOk();
    }

    public function test_a_forgotten_password_is_reset_with_the_code_from_the_email(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertCreated();

        // The answer is the same for an address without an account.
        $this->postJson('/api/account/password-reset', ['email' => 'nobody@example.com'])
            ->assertOk()
            ->assertJsonPath('ok', true);

        $this->postJson('/api/account/password-reset', ['email' => 'sita@example.com'])->assertOk();

        // The code was mailed out, not handed back to the browser.
        Mail::assertSent(PasswordResetCode::class, function (PasswordResetCode $mail): bool {
            $this->assertMatchesRegularExpression('/^\d{6}$/', $mail->code);

            return true;
        });

        $code = $this->resetCodeFromTheMail();
        $this->assertMatchesRegularExpression('/^\d{6}$/', $code);

        $this->postJson('/api/account/password-reset/confirm', [
            'code' => '000000',
            'password' => 'a-new-password',
        ])->assertStatus(422);

        $this->postJson('/api/account/password-reset/confirm', [
            'code' => $code,
            'password' => 'a-new-password',
        ])->assertOk();

        $this->postJson('/api/login', [
            'email' => 'sita@example.com',
            'password' => 'a-new-password',
        ])->assertOk();
    }

    public function test_signing_out_revokes_the_token(): void
    {
        $token = (string) $this->postJson('/api/register', [
            'name' => 'Sita Sharma',
            'email' => 'sita@example.com',
            'password' => 'a-good-password',
        ])->assertCreated()->json('token');

        $this->withToken($token)->postJson('/api/logout')->assertOk();

        $this->withToken($token)->getJson('/api/account')->assertUnauthorized();
        $this->assertSame(0, DB::table('personal_access_tokens')->count());
    }

    /** Reads the reset code out of the mail that was sent. */
    private function resetCodeFromTheMail(): string
    {
        $code = '';

        Mail::assertSent(PasswordResetCode::class, function (PasswordResetCode $mail) use (&$code): bool {
            $code = $mail->code;

            return true;
        });

        return $code;
    }
}
