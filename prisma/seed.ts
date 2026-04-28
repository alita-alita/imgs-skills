import path from "node:path";

import { PrismaClient } from "@prisma/client";

const databaseUrl = process.env.DATABASE_URL;

if (databaseUrl?.startsWith("file:./")) {
  const absolutePath = path.join(process.cwd(), databaseUrl.replace("file:./", ""));
  process.env.DATABASE_URL = `file:${absolutePath}`;
}

const db = new PrismaClient();

async function main() {
  await db.generatedResult.deleteMany();
  await db.promptVersion.deleteMany();
  await db.template.deleteMany();
  await db.referenceImage.deleteMany();
  await db.project.deleteMany();

  const project = await db.project.create({
    data: {
      name: "万科样板间提案",
      industry: "interior",
      spaceType: "living-room",
      referenceImages: {
        create: [
          {
            url: "/samples/living-room.jpg",
            kind: "reference"
          },
          {
            url: "/samples/material-board.jpg",
            kind: "moodboard"
          }
        ]
      }
    }
  });

  const versionOne = await db.promptVersion.create({
    data: {
      projectId: project.id,
      industry: "interior",
      versionNumber: 1,
      rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
      structuredPrompt: JSON.stringify({
        spaceType: "living-room",
        style: "modern-minimal",
        materials: ["oak", "stone"],
        colorPalette: ["warm white", "stone gray"],
        lighting: "soft daylight",
        cameraAngle: "wide angle",
        decorElements: ["sofa", "floor lamp"],
        outputPurpose: "concept render",
        negativePrompt: "low quality, cluttered"
      }),
      isPreferred: false
    }
  });

  const versionTwo = await db.promptVersion.create({
    data: {
      projectId: project.id,
      industry: "interior",
      versionNumber: 2,
      rawPrompt: "living room, warm natural, oak, linen, soft daylight",
      structuredPrompt: JSON.stringify({
        spaceType: "living-room",
        style: "warm-natural",
        materials: ["oak", "linen"],
        colorPalette: ["warm white", "beige"],
        lighting: "soft daylight",
        cameraAngle: "wide angle",
        decorElements: ["sofa", "floor lamp", "linen curtain"],
        outputPurpose: "concept render",
        negativePrompt: "low quality, cluttered"
      }),
      isPreferred: true
    }
  });

  await db.generatedResult.createMany({
    data: [
      {
        promptVersionId: versionOne.id,
        imageUrl: "https://cdn.example.com/tuci/vanke-v1.jpg",
        label: "结果预览"
      },
      {
        promptVersionId: versionTwo.id,
        imageUrl: "https://cdn.example.com/tuci/vanke-v2.jpg",
        label: "结果预览"
      }
    ]
  });

  await db.template.createMany({
    data: [
      {
        projectId: project.id,
        name: "现代极简客厅模板",
        industry: "interior",
        spaceType: "living-room",
        structuredPrompt: JSON.stringify({
          spaceType: "living-room",
          style: "modern-minimal",
          materials: ["oak", "stone"],
          colorPalette: ["warm white", "stone gray"],
          lighting: "soft daylight",
          cameraAngle: "wide angle",
          decorElements: ["sofa", "floor lamp"],
          outputPurpose: "concept render",
          negativePrompt: "low quality, cluttered"
        })
      },
      {
        projectId: project.id,
        name: "温润自然客厅模板",
        industry: "interior",
        spaceType: "living-room",
        structuredPrompt: JSON.stringify({
          spaceType: "living-room",
          style: "warm-natural",
          materials: ["oak", "linen"],
          colorPalette: ["warm white", "beige"],
          lighting: "soft daylight",
          cameraAngle: "wide angle",
          decorElements: ["sofa", "linen curtain"],
          outputPurpose: "concept render",
          negativePrompt: "low quality, cluttered"
        })
      }
    ]
  });

  console.log(`Seeded 图辞 demo project: ${project.name}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
