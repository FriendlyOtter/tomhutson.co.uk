import React, { Fragment } from 'react';
import { StaticQuery, graphql } from 'gatsby';
import { Heading, Flex, Box, Text } from 'rebass/styled-components';
import TextLoop from 'react-text-loop';
import { SectionLink } from 'react-scroll-section';
import ReactMarkdown from 'react-markdown';
import markdownRenderer from '../components/MarkdownRenderer';
import Section from '../components/Section';
import SocialLink from '../components/SocialLink';
import MouseIcon from '../components/MouseIcon';
import Triangle from '../components/Triangle';
import { BLOCKS, MARKS } from "@contentful/rich-text-types"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

const Background = () => (
  <div>
    <Triangle
      color="backgroundDark"
      height={['35vh', '80vh']}
      width={['95vw', '60vw']}
    />

    <Triangle
      color="secondary"
      height={['38vh', '80vh']}
      width={['50vw', '35vw']}
    />

    <Triangle
      color="primaryDark"
      height={['25vh', '35vh']}
      width={['75vw', '60vw']}
      invertX
    />

    <Triangle
      color="backgroundDark"
      height={['20vh', '20vh']}
      width={['100vw', '100vw']}
      invertX
      invertY
    />
  </div>
);

const centerHorizontally = { marginRight: 'auto', marginLeft: 'auto' };



const options = {
  renderMark: {
    [MARKS.BOLD]: text => <Bold>{text}</Bold>,
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node, children) => <Text>{children}</Text>,
  },
}

const ArticlePage = () => (
  <Section.Container id="home" Background={Background}>
    <StaticQuery
      query={graphql`
      {
        contentfulArticle {
          bodyText {
            childMarkdownRemark {
              html
            }
          }
          title
        }
      }
      `}
      render={(data) => {
        const { title } = data.contentfulArticle;
        //const { bodyText } = data.contentfulArticle.bodyText;
        const { bodyRichTexthtml } = data.contentfulArticle.bodyText.childMarkdownRemark.html;
        console.log(bodyRichTexthtml)
        return (
          <Fragment>
            <h1
              className="article-header"
              color="black"
              fontSize={[5, 6]}
              mb={[3, 4, 5]}

              dangerouslySetInnerHTML={{
                __html: data.contentfulArticle.title,
              }}
            />

            <div
              className="article-body-text"
              dangerouslySetInnerHTML={{
                __html: data.contentfulArticle.bodyText.childMarkdownRemark.html,
              }}
            />

            <div
              className="article-body-text"



              dangerouslySetInnerHTML={{
                __html: data.contentfulArticle.bodyText.childMarkdownRemark.html,
              }}
            />

          </Fragment>
        );
      }}
    />
  </Section.Container>
);

export default ArticlePage;
