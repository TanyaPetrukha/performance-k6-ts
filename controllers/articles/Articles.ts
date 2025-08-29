import { Base } from "./Base.ts";

export class Articles extends Base {
  readonly articleData: object = {
    article: {
      author: {},
      title: "K6 test",
      description: "test",
      body: "test",
      tagList: [],
    },
  };
  readonly updatedArticle: object = {
    title: "K6 updated",
    description: "test updated",
    body: "test updated",
    tagList: [],
    author: {},
  };

  createArticle(token: string) {
    const articleResponse = this.http.post(
      `${this.baseUrlAPI}/articles`,
      JSON.stringify(this.articleData),
      {
        headers: {
          ...this.headers,
          Authorization: `Token ${token}`,
        },
      }
    );
    return articleResponse;
  }

  editArticle(slug: string, token: string) {
    const editArticleResponse = this.http.put(
      `${this.baseUrlAPI}/articles/${slug}`,
      JSON.stringify({
        article: {
          ...this.updatedArticle,
          slug: slug,
        },
      }),
      {
        headers: {
          ...this.headers,
          Authorization: `Token ${token}`,
        },
      }
    );
    return editArticleResponse;
  }

  deleteArticle(slug: string, token: string) {
    const deleteArticleResponse = this.http.del(
      `${this.baseUrlAPI}/articles/${slug}`,
      null,
      {
        headers: {
          ...this.headers,
          Authorization: `Token ${token}`,
        },
      }
    );
    return deleteArticleResponse;
  }
}
