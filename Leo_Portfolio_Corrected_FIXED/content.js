/* 作品與照片依照使用者提供的檔名及對應關係放置；未提供的作品介紹保持空白。 */
window.portfolioContent = {
  about: "大家好我是徐權宸，來自新北市，目前就讀於銘傳大學商業設計學系，個性外向喜歡與人互動，同時也享受生活的樂趣所以在不同的地方走走看看都會讓我感受到不同的新奇，我也希望自己有健康的身體所以有打籃球的習慣在加上偶爾健身保持活力，但後來發現讀上設計系在忙碌時常常都會早睡早起，再加上自己有拖延症讓我時常會感到煩躁，總之希望自己可以改掉壞習慣，然後也少講一些幹話持續的進步這樣。",
  categories: [
    {
      id: "illustration", name: "插畫", cover: "assets/photos/illustration_01.jpg",
      projects: [
        { title: "裕珍馨60週年繪畫比賽", images: ["assets/photos/illustration_01.jpg"] },
        { title: "沾水筆插畫", images: ["assets/photos/illustration_02.jpg"] },
        { title: "龜兔賽跑", images: ["assets/photos/illustration_03.jpg"] },
        { title: "小紅包", images: ["assets/photos/illustration_04.jpg"] }
      ]
    },
    {
      id: "visual", name: "視覺傳達", cover: "assets/photos/visual_01.png",
      projects: [
        { title: "醫療廢棄物回收再生海報", images: ["assets/photos/visual_01.png"] },
        { title: "Banner設計", images: ["assets/photos/visual_02.png"] }
      ]
    },
    {
      id: "packaging", name: "包裝設計", cover: "assets/photos/packaging_01.jpeg",
      projects: [
        { title: "OOLONG DAYS", images: ["assets/photos/packaging_01.jpeg"] }
      ]
    },
    {
      id: "collaboration", name: "產學合作", cover: "assets/photos/collaboration_01.png",
      projects: [
        { title: "福源山步道", images: ["assets/photos/collaboration_01.png"] },
        { title: "福源山步道", images: ["assets/photos/collaboration_02.png"] }
      ]
    },
    {
      id: "editorial", name: "數位出版編排", cover: "assets/photos/editorial_01.png",
      projects: [
        { title: "我走過的日本", images: ["assets/photos/editorial_01.png"] }
      ]
    }
  ]
};
