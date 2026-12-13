# RowLens
Open index.html directly in a browser. No dependencies, analytics or backend.

Try the synthetic orders dataset. Remove eight duplicate rows and undo. Click a highlighted cell to compare against the original. History retains 25 changes until you reload or replace the table.

UTF-8 only. Delimiter inferred from first line. Blank lines skipped, line endings normalized. Export includes all remaining rows and prefixes formula-like strings with an apostrophe. Import identifiers as text. Review flags manually before using results.

Run node test.cjs to check CSV parsing and export.
