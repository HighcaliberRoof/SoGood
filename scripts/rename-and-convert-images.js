/**
 * Rename images to SEO-friendly names and convert to WebP
 * SEO naming: lowercase, hyphens, descriptive keywords
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PUBLIC = path.join(__dirname, '../public');

// Map: relative path from public/ -> { newPath, convert: true }
// For files already webp, we just rename (convert: false)
const IMAGE_MAP = [
  // high-caliber - portfolio & project images
  { old: 'images/high-caliber/after-membrene-v2.jpeg', new: 'images/high-caliber/membrane-recovery-after.webp' },
  { old: 'images/high-caliber/commercial_roofing_property.jpg', new: 'images/high-caliber/commercial-roofing-property.webp' },
  { old: 'images/high-caliber/giphy-downsized-large-10-1-v2.png', new: 'images/high-caliber/commercial-roof-project-10.webp' },
  { old: 'images/high-caliber/giphy-downsized-large-15-1.png', new: 'images/high-caliber/roof-coating-project-15.webp' },
  { old: 'images/high-caliber/IMG-5109.jpg', new: 'images/high-caliber/metal-roof-coating-project.webp' },
  { old: 'images/high-caliber/Membrane-recovery-finish.jpeg', new: 'images/high-caliber/membrane-recovery-finish.webp' },
  { old: 'images/high-caliber/membrane-recovery-roof-commercial.jpeg', new: 'images/high-caliber/membrane-recovery-roof-commercial.webp' },
  { old: 'images/high-caliber/new_roof_nc.jpg', new: 'images/high-caliber/new-roof-installation-nc.webp' },
  { old: 'images/high-caliber/roof_coatings_nc.jpg', new: 'images/high-caliber/roof-coatings-nc.webp' },
  { old: 'images/high-caliber/roof-5700.jpg', new: 'images/high-caliber/commercial-roof-5700.webp' },
  { old: 'images/high-caliber/roof-7079.jpg', new: 'images/high-caliber/roof-restoration-7079.webp' },
  { old: 'images/high-caliber/roof-repair-after.jpeg', new: 'images/high-caliber/roof-repair-after.webp' },
  { old: 'images/high-caliber/roof-whote.jpg', new: 'images/high-caliber/white-roof-coating.webp' },
  { old: 'images/high-caliber/Roof8733jpg_6def9724c0.jpeg', new: 'images/high-caliber/commercial-roof-project-8733.webp' },
  { old: 'images/high-caliber/roofing_commercial_nc.jpg', new: 'images/high-caliber/commercial-roofing-nc.webp' },
  { old: 'images/high-caliber/roofing_warehouse.jpg', new: 'images/high-caliber/warehouse-roofing.webp' },
  { old: 'images/high-caliber/spartanburg_roofing.jpg', new: 'images/high-caliber/spartanburg-roofing.webp' },
  { old: 'images/high-caliber/roofing_coating_nc-hero.jpg', new: 'images/high-caliber/roof-coating-hero.webp' },
  // high-caliber - service page images
  { old: 'images/high-caliber/Membrane-recovery-after-800x534-v2.jpeg', new: 'images/high-caliber/membrane-recovery-after-800x534.webp' },
  { old: 'images/high-caliber/Membrane-recovery-large.jpeg', new: 'images/high-caliber/membrane-recovery-large.webp' },
  { old: 'images/high-caliber/Spray_foam_roofing_system_72b2a194af-v2.jpeg', new: 'images/high-caliber/spray-foam-roofing-system.webp' },
  { old: 'images/high-caliber/spray-foam-roofing.jpeg', new: 'images/high-caliber/spray-foam-roofing.webp' },
  { old: 'images/high-caliber/TPO_Roofing.png', new: 'images/high-caliber/tpo-roofing.webp' },
  { old: 'images/high-caliber/TPO_4.jpg', new: 'images/high-caliber/tpo-roofing-4.webp' },
  { old: 'images/high-caliber/TPO_9.jpg', new: 'images/high-caliber/tpo-roofing-9.webp' },
  { old: 'images/high-caliber/metal-roof-restoration-7.jpg', new: 'images/high-caliber/metal-roof-restoration-7.webp' },
  { old: 'images/high-caliber/roof-8619.jpg', new: 'images/high-caliber/roof-restoration-8619.webp' },
  // high-caliber - logos & certifications
  { old: 'images/high-caliber/1519867803732.webp', new: 'images/high-caliber/partner-owens-corning.webp', copyOnly: true },
  { old: 'images/high-caliber/CRRC-logo.png', new: 'images/high-caliber/crrc-logo.webp' },
  { old: 'images/high-caliber/EnergyStar.webp', new: 'images/high-caliber/energy-star-logo.webp', copyOnly: true },
  { old: 'images/high-caliber/conklin.png', new: 'images/high-caliber/conklin-logo.webp' },
  { old: 'images/high-caliber/fm-approved.png', new: 'images/high-caliber/fm-approved-logo.webp' },
  { old: 'images/high-caliber/high-caliber-logo.png', new: 'images/high-caliber/high-caliber-logo.webp' },
  // high-caliber - service area map
  { old: 'images/high-caliber/Only_highlight_the_areas_i_asked_for_sc_nc_ga__tn__a4bacc62b3.jpeg', new: 'images/high-caliber/service-area-map-sc-nc-ga-tn.webp' },
  // heroes
  { old: 'images/heroes/hero-background.png', new: 'images/heroes/hero-background.webp' },
  // services
  { old: 'images/services/about-our-story.jpg', new: 'images/services/about-our-story.webp' },
  { old: 'images/services/Metal_roof_restoration_0b3040211e.webp', new: 'images/services/metal-roof-restoration.webp', copyOnly: true },
  { old: 'images/services/TPO_Roofing.webp', new: 'images/services/tpo-roofing.webp', copyOnly: true },
  // sections
  { old: 'images/sections/roof_coatings_nc.webp', new: 'images/sections/roof-coatings-nc.webp', copyOnly: true },
  // root images
  { old: 'images/High-Caliber-White.webp', new: 'images/high-caliber-logo-white.webp', copyOnly: true },
  { old: 'images/roofing-warehouse.webp', new: 'images/warehouse-roofing.webp', copyOnly: true },
];

async function convertToWebp(inputPath, outputPath) {
  await sharp(inputPath)
    .webp({ quality: 85, effort: 6 })
    .toFile(outputPath);
}

async function copyFile(inputPath, outputPath) {
  fs.copyFileSync(inputPath, outputPath);
}

async function processImage({ old: oldRel, new: newRel, copyOnly }) {
  const inputPath = path.join(PUBLIC, oldRel);
  const outputPath = path.join(PUBLIC, newRel);

  if (!fs.existsSync(inputPath)) {
    console.log(`⚠️  Skip: ${oldRel} (not found)`);
    return { old: oldRel, new: newRel, success: false };
  }

  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  try {
    if (copyOnly) {
      await copyFile(inputPath, outputPath);
      console.log(`📋 ${path.basename(oldRel)} → ${path.basename(newRel)} (copied)`);
    } else {
      await convertToWebp(inputPath, outputPath);
      const origSize = (fs.statSync(inputPath).size / 1024).toFixed(1);
      const newSize = (fs.statSync(outputPath).size / 1024).toFixed(1);
      console.log(`✅ ${path.basename(oldRel)} → ${path.basename(newRel)} (${origSize}KB → ${newSize}KB)`);
    }
    return { old: oldRel, new: newRel, success: true };
  } catch (err) {
    console.error(`❌ ${oldRel}:`, err.message);
    return { old: oldRel, new: newRel, success: false };
  }
}

async function main() {
  console.log('🖼️  Renaming and converting images to WebP...\n');

  const results = [];
  for (const item of IMAGE_MAP) {
    const result = await processImage(item);
    results.push(result);
  }

  // Delete originals (only if conversion succeeded and old !== new path)
  console.log('\n🗑️  Removing original files...');
  for (const { old: oldRel, new: newRel, success } of results) {
    if (success && oldRel !== newRel) {
      const inputPath = path.join(PUBLIC, oldRel);
      if (fs.existsSync(inputPath)) {
        fs.unlinkSync(inputPath);
        console.log(`   Removed ${oldRel}`);
      }
    }
  }

  // Write path mapping for code updates
  const mapping = {};
  results.filter(r => r.success).forEach(r => {
    mapping['/' + r.old] = '/' + r.new;
  });
  fs.writeFileSync(
    path.join(__dirname, 'image-path-mapping.json'),
    JSON.stringify(mapping, null, 2)
  );

  console.log('\n📊 Done. Path mapping saved to scripts/image-path-mapping.json');
}

main().catch(console.error);
