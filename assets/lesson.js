document.addEventListener("DOMContentLoaded", () => {
	var copyButtons = document.querySelectorAll(".copy-input-button");
	// console.log(copyButtons);
	copyButtons.forEach(button => {
		button.addEventListener("click", e => {
			// console.log(e.target);
			
			var button = e.target;
			var testInput = button?.parentElement?.nextElementSibling?.innerText;

			if(testInput)
			{
				navigator.clipboard.writeText(testInput);
			}
		});
	});
	
	var hideTestsButtons = document.querySelectorAll(".hide-tests-button");
	hideTestsButtons.forEach(button => {
		button.addEventListener("click", e => {
			// console.log(e.target);
			
			var button = e.target;
			var tbody = button?.parentElement?.parentElement?.parentElement;
			// console.log(tbody);
			
			if(!tbody)
			{
				return;
			}
			
			trList = tbody.children;
			// console.log(trList);
			
			if(!trList || trList.length <= 1)
			{
				return;
			}
			
			var currHidden = trList[1].classList.contains("sample-row-hidden");
			// console.log(currHidden);
			
			for(var i = 1; i < trList.length; ++i)
			{
				if(currHidden)
				{
					trList[i].classList.remove("sample-row-hidden");
				}
				else
				{
					trList[i].classList.add("sample-row-hidden");
				}
			}
			
			
			button.innerText = currHidden ? "Скрий тестовете" : "Покажи тестовете";
		});
	});
});
