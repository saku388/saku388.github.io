# GitHub Pages 公開手順

1. profile.js の name を実名の日英表記に変え、email に公開用アドレスを入力します。空欄の場合は準備中と表示します。
2. meetings と papers の行頭の // を外して例を編集します。参加のみなら title は省略できます。date は YYYY-MM-DD または YYYY、doi と arxiv は識別子のみです。未使用の例は削除します。公開リポジトリではコメントも公開されます。
3. 0.jpg（ブラックホール）、1.jpg（顔写真）、2.jpg と 3.jpg（写真）を同名の JPEG で置き換えます。位置情報を削除し、公開許可を確認してください。index.html の Illustration、写真の題名と alt、自己紹介、研究文も確認します。data-j が日本語、要素の中身が英語です。
4. index.html をブラウザで開き、内容を確認します。
5. https://github.com/new でユーザー名.github.io という公開リポジトリを新規作成します。既にある場合は上書きを避け、別名のリポジトリを使えます。
6. 展開したファイルを直接リポジトリの最上位へアップロードして main にコミットします。ZIP のままアップロードしないでください。
7. Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save。公開後は Visit site から開けます。
8. 更新は GitHub 上で profile.js を編集しコミットします。

https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
