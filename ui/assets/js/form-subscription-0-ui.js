document.querySelector("#picker-box").addEventListener('click', handleLabelClick);

    function handleLabelClick(event) {
        event.stopPropagation();
        const label = event.target.closest("label");
        if (label && this.contains(label)) {
            // Ignore this click
            return;
        }
        const span = event.target.closest("span");
        if (span && this.contains(span)) {
            // Ignore this click
            return;
        }
        const rbs = document.querySelectorAll("input[name='picker-radio']");

        for (const rb of rbs) {
            if (rb.checked) {
                color_code = rb.value;
                break;
            }
        }

        /* Section background */
        if (btn_id === "btn_section_bg") {
            newStyle = sectionClassName+ " { background-color: var("+color_code+") }\n";
            sub_string = sectionClassName+ " { background-color: ";
        }

        /* badge text */
        else if (btn_id === "btn_badge_text") {
            newStyle = sectionClassName+ " > .badge span { color: var("+color_code+") }\n";
            sub_string = ".badge span { color";
        }

        /* badge background */
        else if (btn_id === "btn_badge_bg") {
            newStyle = sectionClassName+ " > .badge span { background-color: var("+color_code+") }\n";
            sub_string = ".badge span { background-color";
        }

        /* h2 main heading */
        else if (btn_id === "btn_h2_text") {
            newStyle = sectionClassName+ " > h2 { color: var("+color_code+") }\n";
            sub_string = "h2 { color:"
        }

        /* h2 main heading highlight text */
        else if (btn_id === "btn_h2_highlight") {
            newStyle = sectionClassName+ " > h2 span.highlight { color: var("+color_code+") }\n";
            sub_string = "h2 span.highlight";
        }

        /* h2 main heading bottom border */
        else if (btn_id === "btn_h2_border") {
            newStyle = sectionClassName+ " > h2.heading-underline::after { background-color: var("+color_code+") }\n";
            sub_string = "h2.heading-underline";
        }

        /* Section paragraph text */
        else if (btn_id === "btn_para_text_not_data") {
            newStyle = sectionClassName+ " > p:not(.data) { color: var("+color_code+") }\n";
            sub_string = " p:not(.data) {";
        }

        /* Section paragraph text data privacy */
        else if (btn_id === "btn_para_text_data") {
            newStyle = sectionClassName+ " > p.data { color: var("+color_code+") }\n";
            sub_string = " p.data {";
        }

        /* === Input field === */

        else if (btn_id === "btn_input_border_passive") {
            newStyle = sectionTheme+sectionClassName+" form input[type] { border-color: var("+color_code+") }\n\n";
            sub_string = "form input[type] { border-color: { border-color";
        }

        else if (btn_id === "btn_input_border_active") {
            newStyle = sectionTheme+sectionClassName+" form input[type]:focus { border-color: var("+color_code+") }\n\n";
            sub_string = "form input[type]:focus { border-color";
        }

        else if (btn_id === "btn_input_text_passive") {
            newStyle = sectionTheme+sectionClassName+" form input[type] { color: var("+color_code+") }\n\n";
            sub_string = "form input[type] { color";
        }

        else if (btn_id === "btn_input_text_active") {
            newStyle = sectionTheme+sectionClassName+" form input[type]:focus { color: var("+color_code+") }\n\n";
            sub_string = "form input[type]:focus { color";
        }

        else if (btn_id === "btn_input_bg_passive") {
            newStyle = sectionTheme+sectionClassName+" form input[type] { background-color: var("+color_code+") }\n\n";
            sub_string = "form input[type] { background-color: ";
        }

        else if (btn_id === "btn_input_bg_active") {
            newStyle = sectionTheme+sectionClassName+" form input[type]:focus { background-color: var("+color_code+") }\n\n";
            sub_string = "form input[type]:focus { background-color";
        }

        /* === Buttons === */

        /* Text colour: passive */
        else if (btn_id === "btn_subscribe_text_passive") {
            // Get class of buttons
            newStyle = sectionTheme+sectionClassName+" form button,\n"+sectionTheme+sectionClassName+" form button:link,\n"+sectionTheme+sectionClassName+" form button:visited { color: var("+color_code+") }\n\n";
            sub_string = " form button:visited { color";
        }

        /* Text colour: active */
        else if (btn_id === "btn_subscribe_text_active") {
            newStyle = sectionTheme+sectionClassName+" form button:focus,\n"+sectionTheme+sectionClassName+" form button:hover,\n"+sectionTheme+sectionClassName+" form button:active { color: var("+color_code+") }\n\n";
            sub_string = " form button:active { color";
        }

        /* Background colour: passive */
        else if (btn_id === "btn_subscribe_bg_passive") {
            newStyle = sectionTheme+sectionClassName+" form button,\n"+sectionTheme+sectionClassName+" form button:link,\n"+sectionTheme+sectionClassName+" form button:visited { background-color: var("+color_code+") }\n\n";
            sub_string = " form button:visited { background-color";
        }

        /* Background colour: active */
        else if (btn_id === "btn_subscribe_bg_active") {
            newStyle = sectionTheme+sectionClassName+" form button:focus,\n"+sectionTheme+sectionClassName+" form button:hover,\n"+sectionTheme+sectionClassName+ " form button:active { background-color: var("+color_code+") }\n\n";
            sub_string = " form button:active { background-color";
        }

        /* Border colour: passive */
        else if (btn_id === "btn_subscribe_border_passive") {
            newStyle = sectionTheme+sectionClassName+" form button,\n"+sectionTheme+sectionClassName+" form button:link,\n"+sectionTheme+sectionClassName+" form button:visited { border-color: var("+color_code+") }\n\n";
            sub_string = " form button:visited { border-color";
        }

        /* Border colour: active */
        else if (btn_id === "btn_subscribe_border_active") {
            newStyle = sectionTheme+sectionClassName+" form button:focus,\n"+sectionTheme+sectionClassName+" form button:hover,\n"+sectionTheme+sectionClassName+" form button:active { border-color: var("+color_code+") }\n\n";
            sub_string = " form button:active { border-color";
        }

        // console.log(sub_string);
        // console.log(newStyle);
        doUpdateArray(sub_string,newStyle);
    }

