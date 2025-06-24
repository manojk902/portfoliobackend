import swaggerJsDoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import { config } from 'dotenv'

config();

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: `Portfolio API`,
            version: `1.0.0`,
            description: `API documentation for the portfolio service`
        },
        servers: [{
            url: `${process.env.BASE_URL_SERVER}/api/v1/portfolio`
        }]
    },
    apis: [`./src/route/*.route.ts`]
};

const swaggerSpec = swaggerJsDoc(options);
export { swaggerSpec, swaggerUi }
