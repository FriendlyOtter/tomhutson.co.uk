const path = require(`path`);
const slash = require(`slash`);

// from https://github.com/gatsbyjs/gatsby/issues/3344
exports.sourceNodes = ({ actions }) => {
  const { createTypes } = actions
  const typeDefs = `
    type ContentfulPage implements Node {
      sections: ContentfulSection
    }
    type ContentfulSection implements Node {
      title: String
    }
  `
  createTypes(typeDefs)
};

exports.createPages = ({ graphql, actions }) => {
  const { createPage } = actions;
  // we use the provided allContentfulArticle query to fetch the data from Contentful
  return graphql(
    `
      {
        allContentfulArticle {
          edges {
            node {
              id
              slug
            }
          }
        }
      }
    `
  ).then(result => {
      if (result.errors) {
        console.log("Error retrieving contentful data",      result.errors);
      }
      // Resolve the paths to our template
      const blogPostTemplate = path.resolve("./src/pages/article.js");
      // Then for each result we create a page.
      result.data.allContentfulArticle.edges.forEach(edge => {
        createPage({
          path: `/articles/${edge.node.slug}/`,
          component: slash(blogPostTemplate),
          context: {
	    slug: edge.node.slug,
            id: edge.node.id
          }
        });
      });
    })
    .catch(error => {
      console.log("Error retrieving contentful data", error);
    });
};