
import React, { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "../App.css";

function ProductCard() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Register custom helper before rendering
  Handlebars.registerHelper("formatCurrency", function (price) {
    return "$" + Number(price).toFixed(2);
  });

  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  const template = `
    <div class="product-card">
      <h2>{{title}}</h2>

      <p class="price">
        Price: {{formatCurrency price}}
      </p>

      <p>
        Discount: {{discountPercentage}}%
      </p>

      <h3>Product Tags:</h3>

      <div class="tags">
        {{#each tags}}
          <span class="tag {{#if @first}}first-tag{{/if}}">
            {{this}}
          </span>
        {{/each}}
      </div>
    </div>
  `;

  const compiledTemplate = Handlebars.compile(template);
  const html = compiledTemplate(product);

  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export default ProductCard;
