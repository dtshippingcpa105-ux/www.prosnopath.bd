// Hostinger Node.js হোস্টিংয়ের প্রবেশ ফাইল।
// শিক্ষার্থীদের ডাটাবেস রাখা হয় অ্যাপের ফোল্ডারের বাইরে (হোম ফোল্ডারে), যাতে প্রতিবার নতুন কোড এলেও তথ্য মুছে না যায়।
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

if (!process.argv.includes("--student-hosted")) process.argv.push("--student-hosted");
// সাইটের স্থায়ী ঠিকানা। ডোমেইন বদলালে শুধু এখানে বদলাতে হবে।
process.env.PROSNOPATH_STUDENT_ORIGIN = "https://prosnopath.com";
process.env.PROSNOPATH_DATA_DIR ||= join(homedir(), "prosnopath-data");
await mkdir(process.env.PROSNOPATH_DATA_DIR, { recursive: true, mode: 0o700 });
await import("./preview.mjs");
