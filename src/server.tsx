import { createServer, Model } from "miragejs";
import products from "./electronics.json";

export function makeServer() {

  const server = createServer({

    models: {
      product: Model,
    },

    seeds(server) {
      products.forEach((p) => {
        server.create("product", p as any);
      });
    },
    routes() {
      this.namespace = "api";
      this.get("/homeItems", (schema: any) => {
        return schema.all("product");

      });
      this.get("/products", (schema: any) => {
        return schema.all("product");
      });
      this.get("/products/:id", (schema: any, request: any) => {
        return schema.find("product", request.params.id);
      });
      this.post("/products", (schema: any, request: any) => {
        const body = JSON.parse(request.requestBody);
        return schema.create("product", body);
      });
      this.patch("/products/:id", (schema: any, request: any) => {
        const body = JSON.parse(request.requestBody);
        const product = schema.find(
          "product",
          request.params.id
        );
        return product.update(body);
      });

      this.del("/products/:id", (schema: any, request: any) => {
        const product = schema.find(
          "product",
          request.params.id
        );
        product.destroy();
        return {
          message: "Deleted successfully",
        };
      });
    },
  });
  return server;
}