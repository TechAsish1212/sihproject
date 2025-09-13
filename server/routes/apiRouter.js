// import { Router } from "express";
// import fs from "fs";
// import path from "path";
// const apiRouter = Router();
// import jwt from "jsonwebtoken";

// apiRouter.get('/', (req, res) => {
//     return res.json({
//         success: true,
//         status: "success",
//         statusCode: 200,
//         message: "API is working correctly"
//     });
// });

// const authMiddleware = (req, res, next) => {
//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//         return res.status(401).json({
//             success: false,
//             status: "error",
//             statusCode: 401,
//             message: "Authorization header missing"
//         });
//     }

//     const token = authHeader.split(' ')[1];

//     if (!token) {
//         return res.status(401).json({
//             success: false,
//             status: "error",
//             statusCode: 401,
//             message: "Token missing"
//         });
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (error) {
//         return res.status(401).json({
//             success: false,
//             status: "error",
//             statusCode: 401,
//             message: "Invalid token"
//         });
//     }
// };

// apiRouter.post("/signup", async (req, res) => {
//     const { name,username, password } = req.body;

//     const filPath = path.join(process.cwd(), "data", "data.json");
//     const data = await fs.readFileSync(filPath, "utf-8")
//     const usersData = JSON.parse(data);

//     const existingUser = usersData.find(user => user.username === username);

//     if (existingUser) {
//         return res.status(409).json({
//             success: false,
//             status: "error",
//             statusCode: 409,
//             message: "Username already exists"
//         });
//     }

//     const newUser = { name,username, password, id: Date.now() };
//     usersData.push(newUser);

//     await fs.writeFileSync(filPath, JSON.stringify(usersData, null, 2));

//     return res.status(201).json({
//         success: true,
//         status: "success",
//         statusCode: 201,
//         message: "User registered successfully",
//         newUser
//     });
// });

// // apiRouter.post("/login", async (req, res) => {
// //     const { username, password } = req.body;

// //     const filPath = path.join(process.cwd(), "data", "data.json");
// //     const data = await fs.readFileSync(filPath, "utf-8")
// //     const usersData = JSON.parse(data);

// //     const newUser = usersData.find(user => user.username === username && user.password === password);

// //     if (!newUser) {
// //         return res.status(401).json({
// //             success: false,
// //             status: "error",
// //             statusCode: 401,
// //             message: "Invalid username or password"
// //         });
// //     }

// //     const jwtToken = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '20d' });

// //     return res.json({
// //         success: true,
// //         status: "success",
// //         statusCode: 200,
// //         message: "User logged in successfully",
// //         token: jwtToken,
// //     });
// // });

// apiRouter.post("/login", async (req, res) => {
//     const { username, password } = req.body;

//     const filPath = path.join(process.cwd(), "data", "data.json");
//     const data = await fs.readFileSync(filPath, "utf-8");
//     const usersData = JSON.parse(data);

//     const existingUser = usersData.find(user => user.username === username && user.password === password);

//     if (!existingUser) {
//         return res.status(401).json({
//             success: false,
//             status: "error",
//             statusCode: 401,
//             message: "Invalid username or password"
//         });
//     }

//     // Generate JWT
//     const jwtToken = jwt.sign({ id: existingUser.id }, process.env.JWT_SECRET, { expiresIn: '20d' });

//     // ✅ Include user info in response
//     return res.json({
//         success: true,
//         status: "success",
//         statusCode: 200,
//         message: "User logged in successfully",
//         token: jwtToken,
//         user: {
//             id: existingUser.id,
//             name: existingUser.name,
//             username: existingUser.username
//         }
//     });
// });


// apiRouter.post("/model", authMiddleware, async (req, res) => {
//     const { lat, lng } = req.body;
//     console.log(lat, lng);
//     let data = null;
//     try {

//         // const response = await fetch({})
//         // data = await response.json();

//     } catch (error) {
//         console.error("Error fetching data from AI model:", error);
//         return res.status(500).json({
//             success: false,
//             status: "error",
//             statusCode: 500,
//             message: "Failed to fetch data from AI model"
//         });
//     }

//     return res.json({
//         success: true,
//         status: "success",
//         statusCode: 200,
//         message: "AI endpoint hit successfully"
//         // response,
//     });
// });

// export default apiRouter;


import { Router } from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const apiRouter = Router();

// ✅ Gemini Client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ------------------ Health Check ------------------
apiRouter.get("/", (req, res) => {
  return res.json({
    success: true,
    status: "success",
    statusCode: 200,
    message: "API is working correctly",
  });
});

// ------------------ Auth Middleware ------------------
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      status: "error",
      statusCode: 401,
      message: "Authorization header missing",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      status: "error",
      statusCode: 401,
      message: "Token missing",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      status: "error",
      statusCode: 401,
      message: "Invalid token",
    });
  }
};

// ------------------ Signup ------------------
apiRouter.post("/signup", async (req, res) => {
  const { name, username, password } = req.body;

  const filePath = path.join(process.cwd(), "data", "data.json");
  const data = await fs.readFileSync(filePath, "utf-8");
  const usersData = JSON.parse(data);

  const existingUser = usersData.find((user) => user.username === username);

  if (existingUser) {
    return res.status(409).json({
      success: false,
      status: "error",
      statusCode: 409,
      message: "Username already exists",
    });
  }

  const newUser = { name, username, password, id: Date.now() };
  usersData.push(newUser);

  await fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2));

  return res.status(201).json({
    success: true,
    status: "success",
    statusCode: 201,
    message: "User registered successfully",
    newUser,
  });
});

// ------------------ Login ------------------
apiRouter.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const filePath = path.join(process.cwd(), "data", "data.json");
  const data = await fs.readFileSync(filePath, "utf-8");
  const usersData = JSON.parse(data);

  const existingUser = usersData.find(
    (user) => user.username === username && user.password === password
  );

  if (!existingUser) {
    return res.status(401).json({
      success: false,
      status: "error",
      statusCode: 401,
      message: "Invalid username or password",
    });
  }

  // Generate JWT
  const jwtToken = jwt.sign(
    { id: existingUser.id },
    process.env.JWT_SECRET,
    { expiresIn: "20d" }
  );

  return res.json({
    success: true,
    status: "success",
    statusCode: 200,
    message: "User logged in successfully",
    token: jwtToken,
    user: {
      id: existingUser.id,
      name: existingUser.name,
      username: existingUser.username,
    },
  });
});

// ------------------ Model (Example) ------------------
apiRouter.post("/model", authMiddleware, async (req, res) => {
  const { lat, lng } = req.body;
  console.log("Coordinates:", lat, lng);

  return res.json({
    success: true,
    status: "success",
    statusCode: 200,
    message: "AI endpoint hit successfully",
    coords: { lat, lng },
  });
});

// ------------------ Gemini AI Assistant ------------------
// apiRouter.post("/ai", authMiddleware, async (req, res) => {
//   try {
//     const { question } = req.body;
//     if (!question) {
//       return res.status(400).json({
//         success: false,
//         status: "error",
//         statusCode: 400,
//         message: "No question provided",
//       });
//     }

//     // Call Gemini AI
//     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
//     const result = await model.generateContent([
//       {
//         role: "user",
//         parts: [{ text: question }],
//       },
//     ]);

//     const answer = result.response.text();

//     return res.json({
//       success: true,
//       status: "success",
//       statusCode: 200,
//       answer,
//     });
//   } catch (error) {
//     console.error("Gemini error:", error);
//     return res.status(500).json({
//       success: false,
//       status: "error",
//       statusCode: 500,
//       message: "Gemini AI response failed",
//     });
//   }
// });


// ------------------ Gemini AI Assistant ------------------
apiRouter.post("/ai", authMiddleware, async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({
      success: false,
      message: "No question provided",
    });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // retry helper (max 3 attempts)
    const askGemini = async (prompt, retries = 3) => {
      try {
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (err) {
        if (err.status === 503 && retries > 0) {
          console.log("⚠️ Gemini overloaded. Retrying...");
          await new Promise((r) => setTimeout(r, 2000)); // wait 2s
          return askGemini(prompt, retries - 1);
        }
        throw err;
      }
    };

    const answer = await askGemini(question);

    return res.json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return res.status(503).json({
      success: false,
      message:
        "⚠️ Gemini AI is currently overloaded. Please try again in a few seconds.",
    });
  }
});



// apiRouter.post("/ai", authMiddleware, async (req, res) => {
//   try {
//     const { question } = req.body;

//     if (!question) {
//       return res.status(400).json({
//         success: false,
//         status: "error",
//         statusCode: 400,
//         message: "No question provided",
//       });
//     }

//     // ✅ Correct Gemini usage
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     // just pass the string
//     const result = await model.generateContent(question);

//     // extract text safely
//     let answer = result?.response?.text?.() || "🤖 No response received.";

//     return res.json({
//       success: true,
//       status: "success",
//       statusCode: 200,
//       answer,
//     });
//   } catch (error) {
//     console.error("Gemini error:", error);
//     return res.json({
//       success: true,
//       status: "success",
//       statusCode: 200,
//       answer: "⚠️ AI is temporarily unavailable, here’s a dummy response 🌱",
//     });
//   }
// });



// apiRouter.post("/ai", authMiddleware, async (req, res) => {
//   try {
//     const { question } = req.body;

//     if (!question) {
//       return res.status(400).json({ error: "Question is required" });
//     }

//     const result = await model.generateContent([
//       { role: "user", parts: [{ text: question }] },
//     ]);

//     console.log("Raw Gemini response:", JSON.stringify(result, null, 2));

//     // Try multiple ways to extract text
//     let answer = "";
//     if (result?.response?.candidates?.[0]?.content?.parts?.[0]?.text) {
//       answer = result.response.candidates[0].content.parts[0].text;
//     } else if (result?.response?.text) {
//       answer = result.response.text();
//     } else {
//       answer = "⚠️ No response from Gemini.";
//     }

//     res.json({ answer });
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     res.status(500).json({ error: "AI failed to generate response" });
//   }
// });

export default apiRouter;
