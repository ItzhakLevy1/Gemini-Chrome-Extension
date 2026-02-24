(() => {
  console.log("Script loaded")

  setTimeout(() => {

    
    // 1. הגדרת ה-XPath
    const xpath = "//infinite-scroller/div[last()]/model-response";
    
    // 2. חיפוש האלמנט ואחסונו במשתנה
    const result = document.evaluate(
      xpath, 
      document, 
      null, 
      XPathResult.FIRST_ORDERED_NODE_TYPE, 
      null
    );
    
    const lastResponse = result.singleNodeValue;
    
    // 3. שימוש במשתנה (למשל הדפסת הטקסט)
    if (lastResponse) {
      console.log("הערך נמצא");
      lastResponse.style.color = 'red';
      lastResponse.style.width = "inherit";
    } else {
      console.log("האלמנט לא נמצא בדף");
    }
    
  }, 5000)

})();
