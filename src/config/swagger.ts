import swaggerJSDoc  from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options:swaggerJSDoc.Options={
    swaggerDefinition:{
        openapi:'3.0.2',
        tags:[

            {
                name:'Products',
                description:'API operations related to products'
        }
        ],
        info:{
            title:'REST API Node.js / Express / TypScript',
            version: '1.0.0',
            description:'API Docs for Products'
        }
    },
     apis: ['./src/router.ts'],
}

const swaggerSpec=swaggerJSDoc(options)
/* Para customizar los logos de swagger en content pones la direccion del logo*/
const swaggerUiOptions:SwaggerUiOptions={
    /* customCss:`
        .topbar-wrapper .link{
        content: ;
        height: 90px;
        width:auto}
    ` */
    customSiteTitle: 'Documentación REST API Express / TypeScript'
} 
export default swaggerSpec
export {
    swaggerUiOptions
}
