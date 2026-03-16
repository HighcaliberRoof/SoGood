const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Image mapping: old filename -> new filename
const imageMap = {
  'shutterstock_2552643005.jpg': 'hero-homepage.webp',
  'pvc-roofing-4.jpg': 'about-section.webp',
  'Commercial Roof Repair_3.jpg': 'service-roof-repair.webp',
  'Commercial Replacement_5-min.jpg': 'service-roof-replacement.webp',
  'Commerical Roof Installation_1.png': 'service-roof-installation.webp',
  'Metal Roof Restoration_8.jpg': 'why-choose-us.webp',
  'TPO_6.jpg': 'process-section.webp',
  'shutterstock_2389646217.jpg': 'services-offered.webp',
  'pvc-roofing-installation.jpg': 'stats-bar.webp',
  'shutterstock_2418480889.jpg': 'project-1.webp',
  'shutterstock_2656175823.jpg': 'project-2.webp',
  'shutterstock_2453172269 (1).jpg': 'project-3.webp',
  'shutterstock_2420236789.jpg': 'final-cta.webp',
};

const imagesDir = path.join(__dirname, '../public/images');
const convertedDir = path.join(__dirname, '../public/images/converted');

// Create converted directory if it doesn't exist
if (!fs.existsSync(convertedDir)) {
  fs.mkdirSync(convertedDir, { recursive: true });
}

async function convertImage(oldFilename, newFilename) {
  const inputPath = path.join(imagesDir, oldFilename);
  const outputPath = path.join(convertedDir, newFilename);

  if (!fs.existsSync(inputPath)) {
    console.log(`⚠️  Skipping ${oldFilename} - file not found`);
    return false;
  }

  try {
    const stats = fs.statSync(inputPath);
    const originalSize = (stats.size / 1024 / 1024).toFixed(2);

    await sharp(inputPath)
      .webp({ 
        quality: 85,
        effort: 6 
      })
      .toFile(outputPath);

    const newStats = fs.statSync(outputPath);
    const newSize = (newStats.size / 1024 / 1024).toFixed(2);
    const savings = ((1 - newStats.size / stats.size) * 100).toFixed(1);

    console.log(`✅ ${oldFilename} → ${newFilename}`);
    console.log(`   ${originalSize} MB → ${newSize} MB (${savings}% smaller)`);
    
    return true;
  } catch (error) {
    console.error(`❌ Error converting ${oldFilename}:`, error.message);
    return false;
  }
}

async function main() {
  console.log('🖼️  Converting images to WebP format...\n');

  const results = [];
  for (const [oldFilename, newFilename] of Object.entries(imageMap)) {
    const success = await convertImage(oldFilename, newFilename);
    results.push({ oldFilename, newFilename, success });
  }

  console.log('\n📊 Conversion Summary:');
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  console.log(`✅ Successful: ${successful}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`\n📁 Converted images saved to: ${convertedDir}`);
  console.log('\n⚠️  Next steps:');
  console.log('1. Review the converted images');
  console.log('2. Replace the original images with the converted ones');
  console.log('3. Update all image references in the codebase');
}

main().catch(console.error);

