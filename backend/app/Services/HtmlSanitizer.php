<?php

namespace App\Services;

/**
 * Cleans the HTML an editor writes in the admin panel before it is published.
 *
 * The panel is used by people who are not developers, so the markup has to be
 * allowed - but a lower privileged admin must not be able to store a script
 * that then runs in every visitor's browser. Everything that can execute code
 * is removed; the formatting stays.
 */
class HtmlSanitizer
{
    /** Tags that are dropped together with everything inside them. */
    private const DANGEROUS_TAGS = 'script|style|iframe|object|embed|form|svg|math|base|link|meta';

    public static function clean(?string $html): string
    {
        if ($html === null || trim($html) === '') {
            return '';
        }

        // A tag that can run code, with its content.
        $html = preg_replace(
            '#<(' . self::DANGEROUS_TAGS . ')\b[^>]*>.*?</\1\s*>#is',
            '',
            $html,
        ) ?? $html;

        // The same tags, left open or closed on their own.
        $html = preg_replace(
            '#</?(' . self::DANGEROUS_TAGS . ')\b[^>]*>#is',
            '',
            $html,
        ) ?? $html;

        // Inline event handlers: onclick=, onerror=, onload=, ...
        $html = preg_replace(
            '#\son[a-z]+\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)#i',
            '',
            $html,
        ) ?? $html;

        // Links and images that point at a script instead of a resource.
        $html = preg_replace(
            '#(href|src|xlink:href)\s*=\s*("|\')\s*(javascript|vbscript):[^"\']*\2#i',
            '$1=$2#$2',
            $html,
        ) ?? $html;

        return $html;
    }
}
