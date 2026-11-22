<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Google Search Console verification (paste your real code) --}}
        <meta name="google-site-verification" content="YOUR_CODE_HERE">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        {{-- Favicons --}}
        <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('favicon-32x32.png') }}">
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('favicon-16x16.png') }}">
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('apple-touch-icon.png') }}">
        <link rel="manifest" href="{{ asset('site.webmanifest') }}">
        <meta name="theme-color" content="#ffffff">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>Rocheli Real Properties | Properties for Sale & Rent</title>
            <meta name="description" content="Rocheli Real Properties offers houses, land and apartments for sale and rent. Browse our listings and find your next property with a trusted agency.">
            <meta name="robots" content="index, follow">
            <link rel="canonical" href="{{ url()->current() }}">

            <meta property="og:type" content="website">
            <meta property="og:site_name" content="Rocheli Real Properties">
            <meta property="og:title" content="Rocheli Real Properties | Properties for Sale & Rent">
            <meta property="og:description" content="Houses, land and apartments for sale and rent from Rocheli Real Properties.">
            <meta property="og:url" content="{{ url()->current() }}">
            <meta property="og:image" content="{{ asset('og-image.jpg') }}">

            <script type="application/ld+json">
                {
                    "@@context": "https://schema.org",
                    "@@type": "WebSite",
                    "name": "Rocheli Real Properties",
                    "url": "https://rocheliproperties.com/"
                }
            </script>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>