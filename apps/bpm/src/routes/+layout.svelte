<script lang="ts">
import "./layout.css";
import { title } from "@me/paths";
import theme from "#lib/theme.js";
import { page } from "$app/state";
import type { LayoutProps } from "./$types";

let { children }: LayoutProps = $props();
</script>

<svelte:head>
  {@html theme}
  <title>{title(page.url.pathname)}</title>
  <link rel="icon" href="data:,">
</svelte:head>

{@render children()}
