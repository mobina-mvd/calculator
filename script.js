const inputBox = $("#inputBox");
const buttons = $("button");

let string = "";
const buttonsArray = buttons.toArray();

$(function () {
  buttonsArray.forEach((btn) => {
    $(btn).click(function (e) {
      e.preventDefault();
      if ($(e.target).text() === "=") {
        string = eval(string); // یک رشته می گیرد و به کد JS تبدیل می کند
        inputBox.val(string);
      } else if ($(e.target).text() === "AC") {
        string = "";
        inputBox.val("");
      } else if ($(e.target).text() === "DEL") {
        string = string.substring(0, string.length - 1);
        inputBox.val(string);
      } else {
        string += $(e.target).text();
        inputBox.val(string);
      }
    });
  });
});
