
const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, fileName) {
    try {
        // Check whether video buffer was received
        if (!file || !Buffer.isBuffer(file)) {
            throw new Error("Invalid video file buffer received.");
        }

        // Check ImageKit environment variables
        const requiredVariables = [
            "IMAGEKIT_PUBLIC_KEY",
            "IMAGEKIT_PRIVATE_KEY",
            "IMAGEKIT_URL_ENDPOINT"
        ];

        const missingVariables = requiredVariables.filter(
            key => !process.env[key]
        );

        if (missingVariables.length > 0) {
            throw new Error(
                `Missing ImageKit environment variables: ${missingVariables.join(", ")}`
            );
        }

        console.log("Starting ImageKit upload...");
        console.log("Video size:", file.length, "bytes");

        const result = await imagekit.upload({
            file: file,
            fileName: fileName
        });

        console.log("ImageKit upload successful!");

        return result;

    } catch (error) {

        console.error("========== IMAGEKIT UPLOAD ERROR ==========");

        console.error({
            message: error?.message,
            help: error?.help,
            statusCode: error?.statusCode,
            response: error?.response?.data,
            errors: error?.errors,
            stack: error?.stack
        });

        console.error("============================================");

        throw error;
    }
}

module.exports = {
    uploadFile
};
