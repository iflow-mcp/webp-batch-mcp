#!/usr/bin/env node
import {
  WebPConverter
} from "./chunk-GT7J7A32.js";

// src/cli.ts
import { Command } from "commander";
import { cpus } from "os";
import chalk from "chalk";
var program = new Command();
program.name("webp-batch").description("Batch convert images to WebP format").version("1.0.0").option("--src <dir>", "Source directory to scan for images", ".").option("--quality <number>", "WebP quality (0-100)", "75").option("--lossless", "Use lossless encoding (good for PNG)", false).option("--overwrite", "Replace original files", false).option("--threads <number>", "Number of concurrent conversions", cpus().length.toString()).option("--preserve-meta", "Preserve EXIF and ICC metadata", false).option("--flat <dir>", "Output all WebP files to specified directory").action(async (options) => {
  try {
    console.log(chalk.blue.bold("\u{1F3A8} WebP Batch Converter"));
    console.log(chalk.gray("=========================================="));
    const quality = parseInt(options.quality);
    const threads = parseInt(options.threads);
    if (isNaN(quality) || quality < 0 || quality > 100) {
      console.error(chalk.red("\u274C Quality must be between 0-100"));
      process.exit(1);
    }
    if (isNaN(threads) || threads < 1) {
      console.error(chalk.red("\u274C Threads must be a positive number"));
      process.exit(1);
    }
    const converter = new WebPConverter();
    const result = await converter.batchConvert({
      src: options.src,
      quality,
      lossless: options.lossless,
      overwrite: options.overwrite,
      threads,
      preserveMeta: options.preserveMeta,
      flat: options.flat
    });
    console.log(chalk.gray("=========================================="));
    console.log(chalk.green.bold("\u{1F4CA} Conversion Report"));
    console.log(chalk.green(`\u2705 Converted: ${result.converted.length} files`));
    console.log(chalk.yellow(`\u23ED\uFE0F  Skipped: ${result.skipped.length} files`));
    console.log(chalk.red(`\u274C Errors: ${result.errors.length} files`));
    console.log(chalk.blue(`\u{1F4BE} Original size: ${Math.round(result.originalKB)} KB`));
    console.log(chalk.blue(`\u{1F5DC}\uFE0F  WebP size: ${Math.round(result.webpKB)} KB`));
    console.log(chalk.green(`\u{1F4B0} Space saved: ${result.savings}%`));
    const jsonReport = JSON.stringify(result, null, 2);
    console.log(chalk.gray("\n\u{1F4CB} JSON Report:"));
    console.log(jsonReport);
    process.exit(result.errors.length > 0 ? 1 : 0);
  } catch (error) {
    console.error(chalk.red(`\u274C Fatal error: ${error instanceof Error ? error.message : error}`));
    process.exit(1);
  }
});
program.parse();
//# sourceMappingURL=cli.js.map