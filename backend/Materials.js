const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
);

const materialsFolder = path.join(__dirname, "../public/materials");

const courses = [
  [
    "Catalyst MTH 121.pdf",
    "MTH 121",
    "Elementary Mathematics",
    "YearOne",
    "FirstSemester",
  ],
  [
    "COS 101 History of Computers.pdf",
    "COS 101",
    "Introduction to Computer Science",
    "YearOne",
    "FirstSemester",
  ],
  [
    "COS 141 NoteA.pdf",
    "COS 141B",
    "Computer Hardware Note B",
    "YearOne",
    "FirstSemester",
  ],
  [
    "Cos 141A Comp Hardware.pdf",
    "COS 141A",
    "Computer Hardware",
    "YearOne",
    "FirstSemester",
  ],
  [
    "Cos 141C CPU-and InstFormat.pdf",
    "COS 141C",
    "CPU and Instruction Format",
    "YearOne",
    "FirstSemester",
  ],
  [
    "Gsp 101 key points .pdf",
    "GSP 101",
    "Use of English 1",
    "YearOne",
    "FirstSemester",
  ],
  [
    "Maths111 Catalyst version.pdf",
    "MATHS 111",
    "Elementary Mathematics 1",
    "YearOne",
    "FirstSemester",
  ],
  ["STA 131 NOTE.pdf", "STA 131", "Inference 1", "YearOne", "FirstSemester"],
  [
    "STAT111 PROBABILITY .pdf",
    "STAT 111",
    "Probability 1",
    "YearOne",
    "FirstSemester",
  ],

  [
    "COS 124notes23.pdf",
    "COS 124",
    "Introduction To Database Systems",
    "YearOne",
    "SecondSemester",
  ],
  [
    "MTH_122_CHAPTER ONE_UPDATED_L_WM.pdf",
    "MTH 122",
    "Elementary Mathematics 3",
    "YearOne",
    "SecondSemester",
  ],
  ["Phy 191.pdf", "PHY 191", "Practical Physics", "YearOne", "SecondSemester"],
  [
    "Stat 172 - Regression Analysis .pdf",
    "STA 172",
    "Statistical Computing",
    "YearOne",
    "SecondSemester",
  ],
  [
    "stat132 2nd material.pdf",
    "STAT 132",
    "Statistical Computing I",
    "YearOne",
    "SecondSemester",
  ],

  [
    "computer organisation and architecture.pdf",
    "COS 243",
    "Computer Architecture and Organisation I",
    "YearTwo",
    "FirstSemester",
  ],
  [
    "COS 265 Dr Omeh Part 1.pdf",
    "COS 265",
    "Foundations of Sequential Program",
    "YearTwo",
    "FirstSemester",
  ],
  [
    "COS 265 DR OMEH PART2.pdf",
    "COS 265",
    "Foundations of Sequential Program",
    "YearTwo",
    "FirstSemester",
  ],
  ["sta 211.pdf", "STA 211", "Probability III", "YearTwo", "FirstSemester"],
  [
    "STA231___Inference_III.pdf",
    "STA 231",
    "Inference III",
    "YearTwo",
    "FirstSemester",
  ],
  ["STAT 211.pdf", "STAT 211", "Probability III", "YearTwo", "FirstSemester"],

  [
    "COS 232 Data Structures and Algorithms Pgs 1-5 (1).pdf",
    "COS 232",
    "Data Structures",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "COS 234_Operating System_LectNote_Updated2026.pdf",
    "COS 234",
    "Operating System I",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "COS 236 Software Engineering I (final updated version).pdf",
    "COS 236",
    "Software Engineering I",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "Lecture Notes On COS 264 (Computer Programming II) Part 2.pdf",
    "COS 264",
    "Computer Programming II",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "STAT 272-(Simple Linear Regression).pdf",
    "STAT 272",
    "Simple Linear Regression",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "stat212_compress.pdf",
    "STAT 212",
    "Probability IV",
    "YearTwo",
    "SecondSemester",
  ],
  [
    "STAT272_Distributions_Excel_Workbook.pdf",
    "STAT 272",
    "Statistical Computing II",
    "YearTwo",
    "SecondSemester",
  ],

  [
    "cos 331 operating systemii concurrency v2 (1).pdf",
    "COS 331",
    "Operating Systems II — Concurrency",
    "YearThree",
    "FirstSemester",
  ],
  ["COS 333.pdf", "COS 333", "COS 333", "YearThree", "FirstSemester"],
  [
    "COS 335 Lecture Note 1.pdf",
    "COS 335",
    "COS 335 — Lecture Note 1",
    "YearThree",
    "FirstSemester",
  ],
  [
    "Course_Code_341-1-1.pdf",
    "COS 341",
    "COS 341",
    "YearThree",
    "FirstSemester",
  ],
  [
    "STA 311 PROBABILITY.pdf",
    "STA 311",
    "Probability",
    "YearThree",
    "FirstSemester",
  ],
  [
    "STA 321 DISTRIBUTION THEORY.pdf",
    "STA 321",
    "Distribution Theory",
    "YearThree",
    "FirstSemester",
  ],
  [
    "STA 331 INFERENCE.pdf",
    "STA 331",
    "Inference",
    "YearThree",
    "FirstSemester",
  ],

  [
    "CEDR 342 SUMMARY (NEW-TEXBOOK)-1.pdf",
    "CEDR 342",
    "CEDR 342 Summary",
    "YearThree",
    "SecondSemester",
  ],
  [
    "SIWES IT Guide.pdf",
    "SIWES",
    "SIWES IT Guide",
    "YearThree",
    "SecondSemester",
  ],
];

const levelNames = {
  YearOne: "100 Level",
  YearTwo: "200 Level",
  YearThree: "300 Level",
};

const semesterNames = {
  FirstSemester: "First Semester",
  SecondSemester: "Second Semester",
};

async function migrateMaterials() {
  for (const [fileName, code, title, year, semester] of courses) {
    const localPath = path.join(materialsFolder, year, semester, fileName);
    const storagePath = `${year}/${semester}/${fileName}`;

    try {
      if (!fs.existsSync(localPath)) {
        console.log(`MISSING: ${fileName}`);
        continue;
      }

      const { data: existing } = await supabase
        .from("course_materials")
        .select("id")
        .eq("file_path", storagePath)
        .maybeSingle();

      if (existing) {
        console.log(`SKIPPED (already registered): ${fileName}`);
        continue;
      }

      const fileBuffer = fs.readFileSync(localPath);

      const { error: uploadError } = await supabase.storage
        .from("course-materials")
        .upload(storagePath, fileBuffer, {
          contentType: "application/pdf",
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { error: insertError } = await supabase
        .from("course_materials")
        .insert({
          title,
          course_code: code,
          level: levelNames[year],
          semester: semesterNames[semester],
          file_name: fileName,
          file_path: storagePath,
        });

      if (insertError) {
        await supabase.storage.from("course-materials").remove([storagePath]);
        throw insertError;
      }

      console.log(`UPLOADED: ${code} - ${fileName}`);
    } catch (error) {
      console.error(`FAILED: ${fileName}`, error.message);
    }
  }

  console.log("Migration process finished.");
}

migrateMaterials();
