import { content_subscription_label, content_subscription_h2, content_subscription_p, content_subscription_p_data } from '../js/arr-content.js';

/*
//////////////// CATEGORY BADGE ABOVE H2 ///////////////
*/

document.getElementById("cb_badge").addEventListener("change", doBadge);

function doBadge() {

    if (!document.getElementById("cb_badge").checked) {
        removeBadge();
    }

    else {
        removeBadge();
        const newUpperLabelDiv = document.createElement("div");
        const newUpperLabelSpan = document.createElement("span");
        newUpperLabelDiv.appendChild(newUpperLabelSpan);
        newUpperLabelDiv.classList.add("badge");
        iframe.contentWindow.document.querySelector('section').prepend(newUpperLabelDiv);
        iframe.contentWindow.document.querySelector('section .badge span').innerText = content_subscription_label;
        iframe.contentWindow.document.querySelector('section').innerHTML = iframe.contentWindow.document.querySelector('section').innerHTML.replace("<div class=\"badge\">", "\n\t\t<div class=\"badge\">");
        document.getElementById("show-badge").style.display="block";
    }
}

/*
//////////////// BADGE TEXT SIZE ///////////////
*/

document.getElementById("form_badge_size_desktop").addEventListener("change", doBadgeFontSizeDesktop);

    function doBadgeFontSizeDesktop() {
        const rbs = document.querySelectorAll("input[name='badge_size_desktop']");
        let selectedValue;

        for (const rb of rbs) {
            if (rb.checked) {
                selectedValue = rb.value;
                break;
            }
        }

        if (selectedValue==="bigger") {
            iframe.contentWindow.document.querySelector("section > .badge").classList.add("bigger-desktop");
        }

        else if (selectedValue==="smaller") {
            iframe.contentWindow.document.querySelector("section > .badge").classList.remove("bigger-desktop");
        }
    }

document.getElementById("form_badge_size_mobile").addEventListener("change", doBadgeFontSizeMobile);

function doBadgeFontSizeMobile() {
    const rbs = document.querySelectorAll("input[name='badge_size_mobile']");
    let selectedValue;

    for (const rb of rbs) {
        if (rb.checked) {
            selectedValue = rb.value;
            break;
        }
    }

    if (selectedValue==="bigger") {
        iframe.contentWindow.document.querySelector("section > .badge").classList.add("bigger-mobile");
    }

    else if (selectedValue==="smaller") {
        iframe.contentWindow.document.querySelector("section > .badge").classList.remove("bigger-mobile");
    }
}

document.getElementById("form_badge_shape").addEventListener("change", doBadgeShape);

function doBadgeShape() {
    const objTextBox = iframe.contentWindow.document.querySelector("section > .badge");
    const rbs = document.querySelectorAll("input[name='switch_badge_shape']");
    let selectedValue;

    for (const rb of rbs) {
        if (rb.checked) {
            selectedValue = rb.value;
            break;
        }
    }

    if (selectedValue==="square") {
        objTextBox.classList.remove("corners-soft");
    }

    else if (selectedValue==="soft") {
        objTextBox.classList.add("corners-soft");
    }
}

function removeBadge() {
    if (iframe.contentWindow.document.querySelector('.badge')) {
        const upperLabel = iframe.contentWindow.document.querySelector('.badge');
        upperLabel.remove();
        document.getElementById("show-badge").style.display="none";
    }

    const arg1 = sectionClassName+ " .badge span { color:";
    const arg2 = sectionClassName+ " .badge span { background-color:";

    removeCSSTagPairs(arg1, arg2);
}

/*
//////////////// H2 ///////////////
*/

document.getElementById("cb_h2").addEventListener("change", doH2);

function doH2() {

    if (!document.getElementById("cb_h2").checked) {
        removeH2();
    }

    else {
        const newH2 = document.createElement("h2");
        newH2.textContent = content_subscription_h2;
        if(iframe.contentWindow.document.querySelector('.badge')) {
            iframe.contentWindow.document.querySelector('.badge').insertAdjacentHTML("afterend", newH2.outerHTML);
        }
        else {
            iframe.contentWindow.document.querySelector('section').prepend(newH2);
        }
        
        iframe.contentWindow.document.querySelector('section').innerHTML = iframe.contentWindow.document.querySelector('section').innerHTML.replace("<h2>", "\n\t\<h2>");
        document.getElementById("rb_size_badge_bigger_desktop").disabled = false;
        document.getElementById("rb_size_badge_smaller_desktop").disabled = false; 
        document.getElementById("rb_size_badge_bigger_mobile").disabled = false;
        document.getElementById("rb_size_badge_smaller_mobile").disabled = false;  
        document.getElementById("btn_h2_text").disabled = false;   
        document.getElementById("cb_h2_highlight").disabled = false;
        document.getElementById("btn_h2_highlight").disabled = false;
        document.getElementById("cb_h2_border").disabled = false;
        document.getElementById("btn_h2_border").disabled = false;

        document.getElementById("rb_size_h2_smaller_desktop").checked = true;
        document.getElementById("rb_size_h2_smaller_mobile").checked = true;
        document.getElementById("cb_h2_highlight").checked = false;
        document.getElementById("btn_h2_highlight").checked = false;
        document.getElementById("cb_h2_border").checked = false;
        document.getElementById("btn_h2_border").checked = false;
    }
}

function removeH2() {
    iframe.contentWindow.document.querySelector("section h2").remove();
    document.getElementById("btn_h2_text").disabled = true;
    document.getElementById("rb_size_badge_bigger_desktop").disabled = true;
    document.getElementById("rb_size_badge_smaller_desktop").disabled = true; 
    document.getElementById("rb_size_badge_bigger_mobile").disabled = true;
    document.getElementById("rb_size_badge_smaller_mobile").disabled = true;   
    document.getElementById("btn_h2_text").disabled = true;   
    document.getElementById("cb_h2_highlight").disabled = true;
    document.getElementById("btn_h2_highlight").disabled = true;
    document.getElementById("cb_h2_border").disabled = true;
    document.getElementById("btn_h2_border").disabled = true;

    const arg1 = "section"+sectionTheme+" > h2 { color:"
    removeCSSTagPairs(arg1);
}


/*
//////////////// MAIN HEADING H2 TEXT SIZE ///////////////
*/

document.getElementById("form_h2_size_desktop").addEventListener("change", doH2FontSizeDesktop);

function doH2FontSizeDesktop() {
    const rbs = document.querySelectorAll("input[name='h2_size_desktop']");
    let selectedValue;

    for (const rb of rbs) {
        if (rb.checked) {
            selectedValue = rb.value;
            break;
        }
    }

    if (selectedValue==="bigger") {
        iframe.contentWindow.document.querySelector("section > h2").classList.add("bigger-desktop");
    }

    else if (selectedValue==="smaller") {
        iframe.contentWindow.document.querySelector("section > h2").classList.remove("bigger-desktop");
    }
}

document.getElementById("form_h2_size_mobile").addEventListener("change", doH2FontSizeMobile);

function doH2FontSizeMobile() {
    const rbs = document.querySelectorAll("input[name='h2_size_mobile']");
    let selectedValue;

    for (const rb of rbs) {
        if (rb.checked) {
            selectedValue = rb.value;
            break;
        }
    }

    if (selectedValue==="bigger") {
        iframe.contentWindow.document.querySelector("section > h2").classList.add("bigger-mobile");
    }

    else if (selectedValue==="smaller") {
        iframe.contentWindow.document.querySelector("section > h2").classList.remove("bigger-mobile");
    }
}


/*
//////////////// MAIN HEADING H2 HIGHLIGHT TEXT ///////////////
*/

document.getElementById("cb_h2_highlight").addEventListener("change", doH2TextHighlight);

function doH2TextHighlight() {

    let elH2Content = iframe.contentWindow.document.querySelector('section > h2').innerHTML;

    if (!document.getElementById("cb_h2_highlight").checked) {
        elH2Content = elH2Content.replace(/<\/?span[^>]*>/g,"");
        iframe.contentWindow.document.querySelector('section > h2').innerHTML = elH2Content;
        document.getElementById("btn_h2_highlight").disabled = true;
        document.getElementById("btn_h2_highlight").checked = false;
        const arg1 = sectionClassName+ " > h2 span.highlight { color:";
        removeCSSTagPairs(arg1);
    }
    else {
        const i = elH2Content.indexOf(" ",1);
        const j = elH2Content.lastIndexOf(" ");
        elH2Content = elH2Content.replace(elH2Content.substring(i+1,j), "<span class=\"highlight\">"+elH2Content.substring(i+1,j)+"</span>");
        iframe.contentWindow.document.querySelector('section > h2').innerHTML = elH2Content;
        document.getElementById("btn_h2_highlight").disabled = false;
        document.getElementById("btn_h2_highlight").checked = false;
    }
}

/*
//////////////// MAIN HEADING H2 BOTTOM BORDER ///////////////
*/

document.getElementById("cb_h2_border").addEventListener("change", doH2Border);

function doH2Border() {

    const objH2 = iframe.contentWindow.document.querySelector('section > h2');

    if (!document.getElementById("cb_h2_border").checked) {
        objH2.classList.remove("heading-underline");
        document.getElementById("btn_h2_border").disabled = true;
        document.getElementById("btn_h2_border").checked = false;
        const arg1 = sectionClassName+ " > h2.heading-underline::after { background-color:";
        removeCSSTagPairs(arg1);
    }
    else {
        objH2.classList.add("heading-underline");
        document.getElementById("btn_h2_border").disabled = false;
        document.getElementById("btn_h2_border").checked = true;
    }
}

/*
//////////////// PARAGRAPH TEXT (NOT DATA MESSAGE) ///////////////
*/

document.getElementById("cb_para_text_not_data").addEventListener("change", doParaText);

function doParaText() {
    if (!document.getElementById("cb_para_text_not_data").checked) {
        removeParaText();
    }
    else {
        const newPara = document.createElement("p");
        newPara.setAttribute("class", "bigger-desktop");
        newPara.innerHTML = content_subscription_p;

        // if h2 exists, insert after h2
        if(iframe.contentWindow.document.querySelector('h2')) {
            iframe.contentWindow.document.querySelector('h2').insertAdjacentHTML("afterend", newPara.outerHTML);
        }
        // else no h2 
        else {
            // if badge exists, insert after badge
            console.log("No h2. Yes badge")
            if(iframe.contentWindow.document.querySelector('.badge')) {
                iframe.contentWindow.document.querySelector('.badge').insertAdjacentHTML("afterend", newPara.outerHTML);
            }
            // else no badge, inert at top of section
            else {
                console.log("No h2. No badge")
                iframe.contentWindow.document.querySelector('section').prepend(newPara);
            }
        }

        iframe.contentWindow.document.querySelector('section').innerHTML = iframe.contentWindow.document.querySelector('section').innerHTML.replace("</h2><p>","</h2>\n\n\t\t<p>");
        document.getElementById("btn_para_text_not_data").disabled = false;
        document.getElementById("rb_size_p_bigger_desktop").disabled = false;
        document.getElementById("rb_size_p_smaller_desktop").disabled = false;
        document.getElementById("rb_size_p_bigger_mobile").disabled = false;
        document.getElementById("rb_size_p_smaller_mobile").disabled = false;
        document.getElementById("rb_size_p_bigger_desktop").disabled = false;
        document.getElementById("rb_size_p_bigger_desktop").checked = true;
        document.getElementById("rb_size_p_smaller_mobile").checked = true;
    }
}

function removeParaText() {
    iframe.contentWindow.document.querySelector("section p:not(.data)").remove();
    document.getElementById("btn_para_text_not_data").disabled = true;
    document.getElementById("rb_size_p_bigger_desktop").disabled = true;
    document.getElementById("rb_size_p_smaller_desktop").disabled = true;
    document.getElementById("rb_size_p_bigger_mobile").disabled = true;
    document.getElementById("rb_size_p_smaller_mobile").disabled = true;
    document.getElementById("rb_size_p_bigger_desktop").disabled = true;
    document.getElementById("rb_size_p_smaller_mobile").checked = true;

    const arg1 = "p:not(.data) { color:";
    removeCSSTagPairs(arg1);
}

/*
//////////////// PARAGRAPH TEXT SIZE ///////////////
*/

document.getElementById("form_p_size_desktop").addEventListener("change", doParaFontSizeDesktop);

    function doParaFontSizeDesktop() {
        const rbs = document.querySelectorAll("input[name='p_size_desktop']");
        let selectedValue;

        for (const rb of rbs) {
            if (rb.checked) {
                selectedValue = rb.value;
                break;
            }
        }

        const objParas = iframe.contentWindow.document.querySelectorAll("section > p");
        const objLists = iframe.contentWindow.document.querySelectorAll("section > ul li");

        if (selectedValue==="bigger") {
            for (let i = 0; i < objParas.length; i++) {
                objParas[i].classList.add("bigger-desktop");
            }
            for (let i = 0; i < objLists.length; i++) {
                objLists[i].classList.add("bigger-desktop");
            }
        }

        else if (selectedValue==="smaller") {
            for (let i = 0; i < objParas.length; i++) {
                objParas[i].classList.remove("bigger-desktop");
            }
            for (let i = 0; i < objLists.length; i++) {
                objLists[i].classList.remove("bigger-desktop");
            }
        }
    }

    document.getElementById("form_p_size_mobile").addEventListener("change", doParaFontSizeMobile);

    function doParaFontSizeMobile() {

        const rbs = document.querySelectorAll("input[name='p_size_mobile']");
        let selectedValue;

        for (const rb of rbs) {
            if (rb.checked) {
                selectedValue = rb.value;
                break;
            }
        }

        const objParas = iframe.contentWindow.document.querySelectorAll("section > p");

        if (selectedValue==="bigger") {
            for (let i = 0; i < objParas.length; i++) {
                objParas[i].classList.add("bigger-mobile");
            }
        }

        else if (selectedValue==="smaller") {
            for (let i = 0; i < objParas.length; i++) {
                objParas[i].classList.remove("bigger-mobile");
            }
        }
    }

/*
//////////////// PARAGRAPH TEXT DATA MESSAGE ///////////////
*/

document.getElementById("cb_para_text_data").addEventListener("change", doParaTextData);

function doParaTextData() {
    if (!document.getElementById("cb_para_text_data").checked) {
        removeParaTextData();
    }
    else {
        const newParaData = document.createElement("p");
        newParaData.setAttribute("class", "data");
        newParaData.innerHTML = content_subscription_p_data;
        iframe.contentWindow.document.querySelector('form').insertAdjacentHTML("afterend", newParaData.outerHTML);
        
        iframe.contentWindow.document.querySelector('section').innerHTML = iframe.contentWindow.document.querySelector('section').innerHTML.replace("</form><p class=\"data\">","</form>\n\n\t\t<p class=\"data\">");
       
        document.getElementById("btn_para_text_data").disabled = false;
    }
}

function removeParaTextData() {
    iframe.contentWindow.document.querySelector("section p.data").remove();
    document.getElementById("btn_para_text_data").disabled = true;
    const arg1 = "p.data { color:";
    removeCSSTagPairs(arg1);
}


/*
//////////////// FORM INPUTS ///////////////
*/

/* Border */
document.getElementById("cb_input_border").addEventListener("change", doInputBorder);

function doInputBorder() {

    if (!document.getElementById("cb_input_border").checked) {
        iframe.contentWindow.document.getElementById("input-email").classList.add("border-trans");
        document.getElementById("dd_input_shape").disabled = true;
        document.getElementById("btn_input_border_passive").disabled = true;
        document.getElementById("btn_input_border_active").disabled = true;
        // const arg1 = "section"+sectionTheme+" > h2 { color:"
        // removeCSSTagPairs(arg1);
    }

    else {
        iframe.contentWindow.document.getElementById("input-email").classList.remove("border-trans");
        document.getElementById("dd_input_shape").disabled = false;
        document.getElementById("btn_input_border_passive").disabled = false;
        document.getElementById("btn_input_border_active").disabled = false;
    }
}

document.getElementById("dd_input_shape").addEventListener("change", doInputShape);

function doInputShape() {
    const el_input = iframe.contentWindow.document.getElementById("input-email");
    let opt = document.getElementById("dd_input_shape").value;

    /* square */
    if (opt==="0") {
        el_input.classList.remove("input-smooth");
        el_input.classList.remove("input-pill");
    }
    /* soft */
    else if (opt==="1") {
        el_input.classList.remove("input-pill");
        el_input.classList.add("input-smooth");
    }
    /* pill */
    else if (opt==="2") {
        el_input.classList.remove("input-smooth");
        el_input.classList.add("input-pill");
    }
}