import 'dotenv/config'
import { GoogleGenAI } from '@google/genai'
import fs from "node:fs"

const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY})

async function generateImage(){
    console.log("Generating your Image.....")

    try{
        const response = await ai.models.generateImages({
            model:'gemini-3-pro-image-preview',
            prompt:'A 16th century woman with long brown hair standing in front of a green vista with cloudy skies. She is looking at the viewer with a faint smileon her lips',
            config:{
                numberOfImages:1,
                aspectRatio:"1:1"
            }
        })

        //The api returns the image as a base64 string
        const generateImage = response.generatedImages[0]
        const buffer = Buffer.from(generateImage.image.imageBytes,"base64")

        fs.writeFileSync("monalisa.png",buffer)

        console.log("Success! The image has ben saved as 'monalisa.png' ")
    }
    catch(error){
        console.log("Image generation failed!  ",error.message)
    }

}

generateImage()