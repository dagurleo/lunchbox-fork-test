const { env } = process;
console.log(process.cwd(), process.getuid(), env["INPUT_WITH-DASH"], env["INPUT_USUAL-ONE"]);
if (env["INPUT_WITH-DASH"] !== "here" || env["INPUT_USUAL-ONE"] !== "false") process.exit(1);
