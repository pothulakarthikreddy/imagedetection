// Local AI explanation service that provides intelligent responses without external API dependency

export interface AnalysisResult {
  status: "original" | "forgery";
  histogramSimilarity: number;
  hashComparison: number;
  confidence: number;
  imageNames?: string[];
}

interface ExplanationTemplate {
  introduction: string;
  technicalAnalysis: string;
  confidenceExplanation: string;
  recommendations: string;
  limitations: string;
}

export function generateLocalExplanation(result: AnalysisResult): string {
  const isOriginal = result.status === "original";
  const confidence = result.confidence;
  const histogramSim = result.histogramSimilarity;
  const hashMatch = result.hashComparison;

  // Generate contextual explanation based on analysis results
  const template = generateExplanationTemplate(result);
  
  return `${template.introduction}

**Technical Analysis:**
${template.technicalAnalysis}

**Confidence Assessment:**
${template.confidenceExplanation}

**Key Findings:**
• Histogram Similarity: ${histogramSim.toFixed(1)}% - ${getHistogramExplanation(histogramSim)}
• Hash Comparison: ${hashMatch.toFixed(1)}% - ${getHashExplanation(hashMatch)}
• Overall Confidence: ${confidence.toFixed(1)}% - ${getConfidenceLevel(confidence)}

**Recommendations:**
${template.recommendations}

**Important Limitations:**
${template.limitations}`;
}

function generateExplanationTemplate(result: AnalysisResult): ExplanationTemplate {
  const isOriginal = result.status === "original";
  const confidence = result.confidence;
  const histogramSim = result.histogramSimilarity;
  const hashMatch = result.hashComparison;

  if (isOriginal) {
    return {
      introduction: `Based on the forensic analysis, this image appears to be **authentic** with ${confidence.toFixed(1)}% confidence. The analysis examined multiple digital signatures and found patterns consistent with an unaltered image.`,
      
      technicalAnalysis: `The analysis employed two primary detection methods:
1. **Histogram Analysis**: Examined the distribution of pixel intensities across color channels
2. **Hash Comparison**: Analyzed cryptographic fingerprints to detect structural changes

Both methods indicate the image maintains its original digital structure without signs of manipulation.`,
      
      confidenceExplanation: `The ${confidence.toFixed(1)}% confidence level is ${getConfidenceLevel(confidence).toLowerCase()}. This assessment is based on the consistency between multiple detection algorithms and the absence of common forgery indicators.`,
      
      recommendations: `• The image appears safe to use as authentic content
• Consider the source and context when evaluating authenticity
• For critical applications, additional verification methods may be beneficial
• Monitor for any unusual artifacts or inconsistencies in surrounding content`,
      
      limitations: `• No detection method is 100% accurate
• Sophisticated editing techniques may not always be detectable
• Image compression and format conversion can affect analysis accuracy
• This analysis cannot detect non-digital alterations (photo staging, lighting manipulation)`
    };
  } else {
    return {
      introduction: `The forensic analysis has detected **potential signs of forgery** with ${confidence.toFixed(1)}% confidence. Multiple indicators suggest this image may have been digitally altered or manipulated.`,
      
      technicalAnalysis: `The analysis identified suspicious patterns through:
1. **Histogram Analysis**: Detected irregularities in pixel distribution that suggest editing
2. **Hash Comparison**: Found structural inconsistencies typical of digital manipulation

These findings indicate the image's digital signature has been altered from its original state.`,
      
      confidenceExplanation: `The ${confidence.toFixed(1)}% confidence level suggests ${getConfidenceLevel(confidence).toLowerCase()} likelihood of manipulation. This assessment considers the severity and consistency of detected anomalies.`,
      
      recommendations: `• Exercise caution when using this image as evidence or documentation
• Investigate the image source and editing history if possible
• Consider requesting the original, unedited version
• Apply additional verification methods before making critical decisions
• Look for corroborating evidence from other sources`,
      
      limitations: `• False positives can occur with heavily compressed or processed images
• Some legitimate editing (basic color correction) may trigger alerts
• Advanced AI-generated content may require specialized detection tools
• The analysis cannot determine the specific type or extent of manipulation`
    };
  }
}

function getHistogramExplanation(similarity: number): string {
  if (similarity >= 85) return "Excellent - Natural color distribution";
  if (similarity >= 70) return "Good - Minor variations detected";
  if (similarity >= 50) return "Moderate - Noticeable irregularities";
  return "Poor - Significant histogram anomalies";
}

function getHashExplanation(match: number): string {
  if (match >= 85) return "Excellent - Strong structural integrity";
  if (match >= 70) return "Good - Minor structural variations";
  if (match >= 50) return "Moderate - Some structural inconsistencies";
  return "Poor - Major structural alterations detected";
}

function getConfidenceLevel(confidence: number): string {
  if (confidence >= 90) return "Very High";
  if (confidence >= 75) return "High";
  if (confidence >= 60) return "Moderate";
  if (confidence >= 40) return "Low";
  return "Very Low";
}

export function generateInteractiveAnswer(
  question: string, 
  result: AnalysisResult,
  conversationHistory: Array<{role: 'user' | 'assistant', content: string}>
): string {
  const questionLower = question.toLowerCase();
  
  // Common question patterns and responses
  if (questionLower.includes('reliable') || questionLower.includes('trust') || questionLower.includes('accurate')) {
    return generateReliabilityAnswer(result);
  }
  
  if (questionLower.includes('technique') || questionLower.includes('method') || questionLower.includes('algorithm')) {
    return generateTechniqueAnswer(result);
  }
  
  if (questionLower.includes('false positive') || questionLower.includes('wrong') || questionLower.includes('mistake')) {
    return generateFalsePositiveAnswer(result);
  }
  
  if (questionLower.includes('look for') || questionLower.includes('examine') || questionLower.includes('check')) {
    return generateExaminationAnswer(result);
  }
  
  if (questionLower.includes('common') || questionLower.includes('typical') || questionLower.includes('types')) {
    return generateCommonTypesAnswer();
  }
  
  if (questionLower.includes('improve') || questionLower.includes('better') || questionLower.includes('enhance')) {
    return generateImprovementAnswer();
  }
  
  if (questionLower.includes('confidence') || questionLower.includes('sure') || questionLower.includes('certain')) {
    return generateConfidenceAnswer(result);
  }
  
  // Default educational response
  return generateDefaultAnswer(question, result);
}

function generateReliabilityAnswer(result: AnalysisResult): string {
  const confidence = result.confidence;
  return `The reliability of these results depends on several factors:

**Current Analysis Confidence: ${confidence.toFixed(1)}%**

**Reliability Factors:**
• **Algorithm Strength**: Our dual-method approach (histogram + hash analysis) provides robust detection
• **Confidence Level**: ${getConfidenceLevel(confidence)} confidence suggests ${confidence >= 75 ? 'strong' : confidence >= 60 ? 'moderate' : 'limited'} reliability
• **Image Quality**: Higher resolution, uncompressed images yield more reliable results

**Limitations to Consider:**
• No forensic method is 100% accurate
• Sophisticated manipulation techniques continue to evolve
• Image compression can affect analysis accuracy
• Some legitimate processing may trigger false positives

**Recommendation**: ${confidence >= 75 ? 'Results are generally reliable for most applications' : confidence >= 60 ? 'Results provide useful guidance but consider additional verification' : 'Results should be supplemented with other verification methods'}`;
}

function generateTechniqueAnswer(result: AnalysisResult): string {
  return `Our analysis employs two primary forensic techniques:

**1. Histogram Analysis**
• Examines pixel intensity distribution across RGB color channels
• Detects irregularities that suggest digital manipulation
• Identifies unnatural color transitions and artifacts
• Current similarity: ${result.histogramSimilarity.toFixed(1)}%

**2. Hash Comparison**
• Analyzes cryptographic fingerprints of image structure
• Detects changes in file integrity and composition
• Identifies structural modifications and copy-move forgeries
• Current match: ${result.hashComparison.toFixed(1)}%

**Advanced Detection Indicators:**
• Compression artifact analysis
• Edge consistency examination  
• Metadata validation
• Statistical anomaly detection

These methods work together to provide comprehensive authenticity assessment, with each technique catching different types of manipulation that others might miss.`;
}

function generateFalsePositiveAnswer(result: AnalysisResult): string {
  const isOriginal = result.status === "original";
  return `${isOriginal ? 'While our analysis indicates authenticity' : 'Yes, false positives are possible'}, here's what to consider:

**Common False Positive Causes:**
• Heavy JPEG compression or multiple re-saves
• Legitimate photo editing (brightness, contrast adjustments)
• Format conversions (PNG to JPEG, etc.)
• Social media processing and filters
• Camera software auto-enhancement

**Reducing False Positives:**
• Use original, unprocessed images when possible
• Avoid heavily compressed or low-quality images
• Check image source and editing history
• Consider the context and purpose of analysis

**Current Analysis Context:**
• Confidence: ${result.confidence.toFixed(1)}% - ${getConfidenceLevel(result.confidence)}
• ${isOriginal ? 'Multiple indicators support authenticity' : 'Multiple indicators suggest manipulation'}

**Recommendation**: ${result.confidence >= 80 ? 'High confidence reduces false positive likelihood' : 'Moderate confidence suggests careful interpretation needed'}`;
}

function generateExaminationAnswer(result: AnalysisResult): string {
  return `When manually examining images for authenticity, look for these key indicators:

**Visual Inspection:**
• **Lighting inconsistencies** - Shadows should be consistent across the image
• **Edge artifacts** - Look for sharp, unnatural boundaries around objects
• **Pixelation differences** - Varying levels of detail in different areas
• **Color inconsistencies** - Unnatural color transitions or mismatched tones

**Technical Indicators:**
• **EXIF metadata** - Check camera settings, timestamps, and GPS data
• **Compression artifacts** - Look for different compression levels in one image
• **Resolution variations** - Different pixel densities in composite images
• **Noise patterns** - Inconsistent digital noise across the image

**Advanced Techniques:**
• Use error level analysis (ELA) tools
• Examine images at high magnification
• Compare similar areas for consistency
• Check for clone stamp or copy-paste patterns

**Based on Current Analysis:**
Your images show ${result.status === "original" ? 'consistent patterns typical of authentic images' : 'irregularities that warrant closer examination'}. Focus particularly on areas with ${result.histogramSimilarity < 70 ? 'color distribution anomalies' : 'structural inconsistencies'}.`;
}

function generateCommonTypesAnswer(): string {
  return `Here are the most common types of image manipulation and forgery:

**1. Copy-Move Forgery**
• Copying parts of an image to hide or duplicate objects
• Often used to remove unwanted elements
• Detection: Look for repeated patterns or textures

**2. Splicing/Composite Images**
• Combining elements from multiple source images
• Creates false scenes or adds/removes people
• Detection: Check lighting, shadows, and perspective consistency

**3. Retouching and Enhancement**
• Smoothing skin, whitening teeth, removing blemishes
• Altering facial features or body proportions
• Detection: Look for unnatural smoothness or perfect symmetry

**4. Color and Exposure Manipulation**
• Dramatically altering colors, contrast, or brightness
• Making scenes appear different (day to night, etc.)
• Detection: Check for realistic color relationships

**5. AI-Generated Content**
• Deepfakes and AI-created images
• Increasingly sophisticated and harder to detect
• Detection: Look for subtle rendering artifacts

**6. Metadata Manipulation**
• Altering EXIF data to change apparent time, location, or camera
• Used to support false narratives
• Detection: Cross-reference with other evidence

**Current Analysis Focus**: Our system is particularly effective at detecting copy-move forgeries, splicing, and structural manipulations through histogram and hash analysis.`;
}

function generateImprovementAnswer(): string {
  return `To improve forgery detection accuracy and reliability:

**For Better Analysis Results:**
• **Use original, high-resolution images** when possible
• **Avoid compressed or heavily processed files**
• **Provide multiple angles or similar images** for comparison
• **Include metadata and source information**

**Advanced Verification Methods:**
• **Cross-reference with reverse image searches**
• **Verify timestamps and location data**
• **Check source credibility and chain of custody**
• **Use multiple detection tools and methods**

**Technical Improvements:**
• **Combine automated analysis with manual inspection**
• **Consider specialized tools for specific manipulation types**
• **Stay updated on emerging forgery techniques**
• **Understand limitations of each detection method**

**Professional Best Practices:**
• **Document your analysis process thoroughly**
• **Consider legal and ethical implications**
• **Seek expert consultation for critical cases**
• **Maintain skepticism and verify findings**

**System Enhancements Available:**
Our platform offers advanced settings to adjust sensitivity levels, algorithm weights, and detection parameters based on your specific needs and the type of content you're analyzing.`;
}

function generateConfidenceAnswer(result: AnalysisResult): string {
  const confidence = result.confidence;
  const level = getConfidenceLevel(confidence);
  
  return `**Confidence Level: ${confidence.toFixed(1)}% (${level})**

**What This Means:**
${confidence >= 90 ? 'Very high confidence - Results are highly reliable with minimal uncertainty' :
  confidence >= 75 ? 'High confidence - Results are generally reliable with low uncertainty' :
  confidence >= 60 ? 'Moderate confidence - Results provide useful guidance but consider additional verification' :
  confidence >= 40 ? 'Low confidence - Results should be supplemented with other analysis methods' :
  'Very low confidence - Results are uncertain and require extensive additional verification'}

**Factors Affecting Confidence:**
• **Image Quality**: ${result.histogramSimilarity >= 80 ? 'High quality data' : 'Quality limitations detected'}
• **Analysis Consistency**: ${Math.abs(result.histogramSimilarity - result.hashComparison) <= 20 ? 'Methods agree well' : 'Some method disagreement'}
• **Detection Clarity**: ${confidence >= 75 ? 'Clear indicators found' : 'Ambiguous indicators present'}

**Confidence Breakdown:**
• Histogram Analysis Strength: ${getHistogramExplanation(result.histogramSimilarity)}
• Hash Analysis Strength: ${getHashExplanation(result.hashComparison)}
• Combined Assessment: ${level}

**Interpretation Guidance:**
${confidence >= 75 ? 'High confidence results can generally be trusted for most applications' :
  confidence >= 60 ? 'Moderate confidence suggests results are likely accurate but verification is recommended' :
  'Low confidence indicates significant uncertainty - seek additional evidence before making decisions'}`;
}

function generateDefaultAnswer(question: string, result: AnalysisResult): string {
  return `Thank you for your question about the image analysis results.

**Current Analysis Summary:**
• **Status**: ${result.status === "original" ? "Appears Authentic" : "Potential Forgery Detected"}
• **Confidence**: ${result.confidence.toFixed(1)}% (${getConfidenceLevel(result.confidence)})
• **Key Metrics**: Histogram ${result.histogramSimilarity.toFixed(1)}%, Hash ${result.hashComparison.toFixed(1)}%

**General Guidance:**
Digital forensic analysis is a complex field that combines multiple detection methods to assess image authenticity. Our system uses statistical analysis and pattern recognition to identify potential manipulation indicators.

**For Specific Questions:**
• Ask about **reliability** to understand result accuracy
• Ask about **techniques** to learn about detection methods  
• Ask about **false positives** to understand potential errors
• Ask about **examination tips** for manual verification guidance
• Ask about **common forgeries** to learn about manipulation types

**Educational Resources:**
Understanding digital forensics helps you make better decisions about image authenticity. Each analysis provides multiple data points that, when combined, give insight into potential manipulation.

Feel free to ask more specific questions about any aspect of the analysis or forensic techniques!`;
}