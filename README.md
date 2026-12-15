# RowLens

[**Open RowLens**](https://bharadwaj204.github.io/RowLens/)

## 30-second demo

1. Click **Sample** to load 180 synthetic orders.
2. Click **Remove duplicates**, then **Remove copies**. The sample drops to 172 rows.
3. Click **Undo** to restore all 180 rows.

## Run locally

Open index.html directly in a browser. No dependencies, analytics or backend.

Click a highlighted cell to compare against the original. History retains 25 changes until you reload or replace the table.

UTF-8 only. Delimiter inferred from first line. Blank lines skipped, line endings normalized. Export includes all remaining rows and prefixes formula-like strings with an apostrophe. Import identifiers as text. Review flags manually before using results.

Run node test.cjs to check CSV parsing and export.
