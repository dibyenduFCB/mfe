const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");
const dependencies = require("./package.json").dependencies;

module.exports = {
    entry: path.resolve(__dirname, "./src/index.tsx"),
    mode: "development",
    devServer: {
        static: {
            directory: path.join(__dirname, "dist")
        },
        port: 3001,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.(js|jsx)$/,
                use: "babel-loader",
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: [".tsx", ".ts", ".js", ".jsx"],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "mfe1",
            exposes: {
                "./app": "./src/App.tsx"
            },
            filename: "remoteEntry.js",
            shared: {
                ...dependencies,
                react: {
                    singleton: true,
                    eager: false,
                    requiredVersion: dependencies["react"],
                },
                "react-dom": {
                    singleton: true,
                    eager: false,
                    requiredVersion: dependencies["react-dom"],
                },
            },
        }),
        new HtmlWebpackPlugin({
            manifest: "./public/manifest.json",
            favicon: "./public/favicon.ico",
            template: "./public/index.html",
        }),
    ],
    output: {
        publicPath: "auto",
        clean: true,
    },
};