// const aiService = require("../services/ai.service");

// module.exports.getResponse = async (req,res) => {
//     const prompt = req.query.prompt;
//     if(!prompt){
//         return res.status(400).send("Prompt is required");
//     }
//     console.log(prompt)
//     const response = await aiService(prompt);

//     res.send(response);
// }

const aiService = require("../services/ai.service");

function formatText(text) {
  return text
    .replace(/#{1,6}\s*/g, "")
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/>\s*/g, "")
    .replace(/^\d+\.\s+/gm, "")   // ✅ only line-start numbering
    .replace(/\n{3,}/g, "\n\n")   // prevent too many breaks
    .trim();
}

exports.getReview = async (req, res) => {
  try {
    const code = req.body.code;

    console.log(code);

    if (!code) {
      return res.status(400).json({
        success: false,
        error: "Code is required",
      });
    }

    const result = await aiService.generateText(`
      Review the following code:
      ${code}

      Explain issues and suggest improvements.
      `);

    const formatted = formatText(result);

    res.send(formatted)
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};