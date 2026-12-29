# Unresolved implementation questions

Confirm with design / PM before treating these as product truth.

1. ~~**Toolbar primary label**~~ **Resolved:** toolbar uses **Update preferences** (instant matching). Modal title remains **Personalize your matches**.

2. **Modal primary action label**  
   Handoff desktop/mobile handoff often uses **Update preferences** / **Update my matches**. Your UserTesting brief lists **Save changes**. This build uses **Save changes** on the modal footer per the brief. Align with Figma mobile footer if it still says **Update my matches**.

3. **Default sort on directory load**  
   R-01 handoff: sort by **Next availability**. This prototype sets default `sort: 'next'`. Confirm against the exact Figma frame you linked (`652:111496`) if any cell should start on **Best fit**.

4. **First-time initial optional preferences**  
   D-01 / ALL-ENT-004: only **English**, **Video**, **Voice** applied; optional categories empty. Earlier usability builds pre-applied Anxiety / Life Coaching / Weekday evening for demo richness. This UserTesting build uses the stricter first-time state. Confirm that is correct for your recruit profile.

5. **Required-field validation timing**  
   Desktop D-19 uses **immediate** row errors when Language/Modality are cleared. Mobile accordion prototype uses **inline guard messages** when deselecting the last required chip and on **Save changes** if invalid. Confirm mobile Figma dev notes expect submit-time row errors instead.

6. **Header back arrow**  
   Tapping back on the directory shows a short “not part of this prototype” toast. Confirm whether UserTesting tasks should ignore this or need a silent no-op.

7. **Portrait licensing**  
   Portraits are local crops from Unsplash (`assets/portraits/UNSPLASH_CREDITS.md`). Confirm Unsplash license and any attribution rules with legal before wide UserTesting share.

8. **Variant assignment**  
   Figma section is **Test [A/B/C]**. Default `index.html` is **Variant A**. Confirm which variant(s) UserTesting will field.