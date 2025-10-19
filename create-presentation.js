const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'Claude Code';
    pptx.title = 'Claude Code Skills';

    // Slide 1: Title
    await html2pptx('slide1.html', pptx);

    // Slide 2: Overview
    await html2pptx('slide2.html', pptx);

    // Slide 3: Development Tools
    await html2pptx('slide3.html', pptx);

    // Slide 4: Design & Art
    await html2pptx('slide4.html', pptx);

    // Slide 5: Testing & Development
    await html2pptx('slide5.html', pptx);

    // Slide 6: Document Processing
    await html2pptx('slide6.html', pptx);

    // Slide 7: Summary
    await html2pptx('slide7.html', pptx);

    // Save
    await pptx.writeFile({ fileName: 'claude-code-skills.pptx' });
    console.log('Presentation created successfully!');
}

createPresentation().catch(console.error);
