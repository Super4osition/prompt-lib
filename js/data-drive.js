/* 딸깍사전 — 구글 드라이브 수집 카드
 *
 * 원본 폴더: 구글 드라이브 "Prompt-lib" (2026-12-03부터 메인, 하위 폴더 "AI_Prompt" 포함 · drive/manifest.json 참고)
 * 이 파일은 동기화 때 Claude가 갱신한다. 손으로 고쳐도 되지만, 원본 파일이 바뀌어
 * 다시 동기화하면 해당 카드는 덮어써진다 (규칙: docs/DRIVE-SYNC.md).
 *
 * 카드 형식은 js/data.js와 같고, 아래 두 가지가 다르다.
 *   type: "drive"            근거 유형 "드라이브 수집" (검증 전 자료)
 *   drive: { fileId, title, modifiedTime }   원본 파일 추적용
 * id는 "drive-" 로 시작한다.
 */

window.DDALKKAK_DRIVE = {
  folder: { title: "Prompt-lib", url: "https://drive.google.com/drive/folders/16gn3m3j9hYggC9AHdv_ey73b6CHfvy1y" },
  lastSync: "2026-12-09",
  totalFiles: 241,
  importedFiles: 131,

  prompts: [
    {
      id: "drive-3d-earbud-poster",
      title: "3D 카툰 이어버드 포스터",
      en: "3D Cartoon Earbud Poster",
      cat: "image",
      type: "drive",
      summary: "내 사진 속 인물을 이어폰 충전 케이스 안에 누운 미니 3D 캐릭터로 만들고, 옆 스마트폰에 좋아하는 곡이 재생되는 제품 사진풍 포스터.",
      when: "프로필·SNS용 캐릭터 이미지, 음악 취향을 보여주는 재미있는 포스터. 참고 사진 업로드가 되는 이미지 모델(ChatGPT, Gemini 등).",
      prompt: `Ultra-realistic 3D cartoon render of a cute stylized {{성별_예_female}} mini character lying inside an open white wireless earbuds charging case on a wooden desk, cozy warm indoor lighting, cinematic depth of field. For character appearance refer to reference image. The character is wearing {{의상_예_a_neon_blue_sweatshirt,_pants,_and_white_sneakers}}. The character is reclining casually with one hand supporting the head and legs crossed slightly, relaxed pose inside the earbuds case like a tiny human figure. Next to the case is a modern smartphone standing vertically on a charging dock displaying a dark-mode music player interface. The screen shows the song title "{{곡_제목_예_Sprinter}}" by "{{아티스트_예_Central_Cee}}" with minimalist album art, playback controls, and progress bar. Two white wireless earbuds are placed naturally on the wooden table in front of the case. Background includes a softly blurred warm home interior with a window light source on the left, a small green plant in a pot, and a glowing lamp in the background. Golden-hour lighting, warm amber tones, shallow depth of field, soft shadows, realistic reflections, premium product photography composition, highly detailed textures, photorealistic materials, Pixar-style character design blended with realistic environment, macro photography feel, bokeh background, centered composition, ultra detailed, 8k render, Octane render, cinematic lighting, realistic skin shading, adorable aesthetic. Camera angle: eye-level close-up shot, 50mm lens, f/1.8 aperture, focus on the miniature character and earbuds case.`,
      tip: "먼저 내 사진(참고 이미지)을 업로드한 뒤 붙여 넣는다. 원본은 여성용(파란 맨투맨, Sprinter – Central Cee)과 남성용(흰 맨투맨, Starboy – The Weeknd) 두 버전이었고, 성별·의상·곡을 빈칸으로 바꿔 하나로 합쳤다. 이미지 모델은 영어 프롬프트가 더 정확하므로 본문은 영어로 두었다.",
      tags: ["이미지", "3D 캐릭터", "포스터", "참고 사진", "음악"],
      sources: [{ name: "내 드라이브: 3D Cartoon Earbud Poster Prompt.pdf", url: "https://drive.google.com/file/d/1UgCDLO4x1ZjJwDZdaQm63mcIB4ABeP2A/view" }],
      drive: { fileId: "1UgCDLO4x1ZjJwDZdaQm63mcIB4ABeP2A", title: "3D Cartoon Earbud Poster Prompt.pdf", modifiedTime: "2026-05-21T00:58:14.643Z" },
    },

    /* ── 2026-12-02 묶음 1 ── */
    {
      id: "drive-brand-board",
      title: "브랜드 아이덴티티 보드",
      en: "Brand Identity Board",
      cat: "image",
      type: "drive",
      summary: "브랜드 이름만으로 로고·패키지·매장·색상·서체까지 담은 디자인 에이전시풍 브랜드 가이드 보드 한 장을 만든다.",
      when: "새 브랜드·가게·제품 콘셉트를 한눈에 보여줄 때, 사업 아이디어 발표·무드보드.",
      prompt: `Create a premium brand identity presentation board for {{브랜드_이름}}, a {{업종_예_coffee}} brand.

Design it like a professional creative agency brand guideline document.

Include:
{{포함할_요소_예_hero_brand_showcase,_logo_presentation,_product_mockups,_packaging_concepts,_color_palette,_typography,_brand_values,_marketing_materials,_storefront_mockups,_lifestyle_photography,_merchandise,_social_media_campaign_visuals}}

Luxury editorial layout. Clean grid system. Modern branding presentation. High-end agency portfolio style. Professional typography. Beautiful visual hierarchy. Photorealistic mockups. Magazine-quality design. 4:5 vertical format. Extremely detailed.`,
      tip: "원본 파일의 일반형·커피·의류·레스토랑 버전을 '업종'과 '포함할 요소' 빈칸으로 합쳤다. 업종별 요소 예 — 커피: cups, coffee bags, cafe storefront, barista scenes / 의류: T-shirts, hoodies, caps, hang tags, lookbook photography / 레스토랑: menu design, takeaway boxes, interior concepts, staff uniforms. 로고 이미지를 함께 올리면 더 정확하다. 잘 되는 비율: 보드 40%, 제품 사진 30%, 마케팅 자료 20%, 디자인 시스템 10%.",
      tags: ["이미지", "브랜딩", "무드보드", "로고", "목업"],
      sources: [{ name: "내 드라이브: ☕ Build a Brand Board with ChatGPT Image.pdf", url: "https://drive.google.com/file/d/1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh/view" }],
      drive: { fileId: "1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh", title: "☕ Build a Brand Board with ChatGPT Image.pdf", modifiedTime: "2026-06-02T22:25:39.772Z" },
    },
    {
      id: "drive-brand-board-personal",
      title: "퍼스널 브랜드 보드",
      en: "Personal Brand Board",
      cat: "image",
      type: "drive",
      summary: "내 사진을 바탕으로 프로필 사진·명함·웹사이트·팟캐스트 커버까지 담은 개인 브랜드 보드를 만든다.",
      when: "프리랜서·크리에이터·창업자의 개인 브랜딩 콘셉트 잡기. 참고 사진 업로드가 되는 이미지 모델.",
      prompt: `Use my uploaded image as the exact identity reference.

Create a complete personal brand identity board around me.

Include:
Professional portraits, social media profile concepts, podcast cover designs, website mockups, personal logo concepts, brand colors, typography system, marketing materials, business cards, content creation visuals, lifestyle photography.

Luxury entrepreneur branding. Creative agency presentation style. Magazine-quality layout. Professional visual identity system. Modern and premium. 4:5 vertical format.`,
      tip: "먼저 내 얼굴이 잘 보이는 사진을 업로드한 뒤 붙여 넣는다. 같은 파일의 '브랜드 아이덴티티 보드'와 짝.",
      tags: ["이미지", "브랜딩", "퍼스널 브랜딩", "참고 사진"],
      sources: [{ name: "내 드라이브: ☕ Build a Brand Board with ChatGPT Image.pdf", url: "https://drive.google.com/file/d/1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh/view" }],
      drive: { fileId: "1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh", title: "☕ Build a Brand Board with ChatGPT Image.pdf", modifiedTime: "2026-06-02T22:25:39.772Z" },
    },
    {
      id: "drive-brand-board-product",
      title: "내 제품 브랜드 보드",
      en: "Product Brand Board",
      cat: "image",
      type: "drive",
      summary: "올린 제품 사진의 디자인을 그대로 유지하면서 패키지·광고·매장 진열까지 담은 제품 브랜딩 보드를 만든다.",
      when: "컵·물병·향수·신발·옷 같은 실제 제품이 있을 때, 상세페이지·투자 자료용 콘셉트.",
      prompt: `Use my uploaded product image as the exact product reference.

Create a complete premium branding presentation board around this product.

Maintain the exact product design.

Generate:
Packaging concepts, advertising campaigns, lifestyle photography, product mockups, store displays, brand identity system, color palette, typography guide, marketing materials.

Luxury agency presentation style. Magazine-quality branding board. Photorealistic. Ultra detailed.`,
      tip: "제품 사진을 먼저 업로드한다. 배경이 깔끔한 사진일수록 제품 모양이 잘 유지된다.",
      tags: ["이미지", "브랜딩", "제품 사진", "참고 사진"],
      sources: [{ name: "내 드라이브: ☕ Build a Brand Board with ChatGPT Image.pdf", url: "https://drive.google.com/file/d/1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh/view" }],
      drive: { fileId: "1oL1nrhZGwoQGrwNRA4shmPHUEvN3Rcoh", title: "☕ Build a Brand Board with ChatGPT Image.pdf", modifiedTime: "2026-06-02T22:25:39.772Z" },
    },
    {
      id: "drive-1950s-vintage-poster",
      title: "1950년대 빈티지 잡지 일러스트",
      en: "1950s Vintage Poster",
      cat: "image",
      type: "drive",
      summary: "올린 사진의 구도·인물은 그대로 두고, 하프톤 점과 바랜 종이 질감이 있는 1950년대 미국 잡지 일러스트로 바꾼다.",
      when: "레트로 프로필, 커플·친구 사진을 빈티지 광고풍으로. 참고 사진 업로드가 되는 이미지 모델.",
      prompt: `Transform the uploaded image into an authentic 1950s mid-century illustration while preserving the original composition, subjects, facial features, pose, perspective, objects, and scene layout exactly as in the source image. Reimagine the entire scene as a vintage American beauty magazine illustration, classic romance comic panel, or retro commercial artwork from the 1940s–1960s. Use bold black ink outlines, elegant simplified forms, hand-painted cel-style shading, vibrant pastel colors, smooth gradients, and highly stylized mid-century illustration techniques. Incorporate visible halftone dots, aged paper grain, subtle print imperfections, faded ink edges, slight color misregistration, vintage offset-print textures, and authentic magazine reproduction artifacts. Faces should appear glamorous and expressive with classic pin-up inspired makeup, graceful eyebrows, soft rosy cheeks, bright lipstick, and polished vintage beauty aesthetics. Hair should be perfectly coiffed with elegant waves, curls, or salon styling typical of the 1950s. Apply a nostalgic color palette dominated by turquoise, aqua, mint green, bubblegum pink, coral, cream, lavender, pale yellow, and warm ivory. Create the appearance of a beautifully preserved vintage magazine page printed decades ago. The final image should feel cheerful, fashionable, optimistic, feminine, charming, and timeless, with the unmistakable look of authentic mid-century commercial illustration.

No text, no captions, no speech bubbles, no logos, no titles, no watermarks, no signatures, no labels, no typography, no printed words anywhere in the image. Vintage beauty advertisement illustration, retro romance comic art, mid-century commercial artwork, 1950s fashion illustration, pin-up aesthetic, halftone printing, aged paper texture, nostalgic pastel palette, highly detailed, authentic vintage print quality, masterpiece.`,
      tip: "참고 사진을 먼저 업로드한다. 끝부분의 'No text…' 줄이 글자가 끼어드는 것을 막아 준다.",
      tags: ["이미지", "레트로", "일러스트", "참고 사진", "스타일 변환"],
      sources: [{ name: "내 드라이브: 1950s Vintage Poster Prompt.pdf", url: "https://drive.google.com/file/d/1sN_iK0n8sYB8yi09FTNl5Bozk2LSesn3/view" }],
      drive: { fileId: "1sN_iK0n8sYB8yi09FTNl5Bozk2LSesn3", title: "1950s Vintage Poster Prompt.pdf", modifiedTime: "2026-06-26T14:27:56.729Z" },
    },
    {
      id: "drive-1960s-riviera",
      title: "1960년대 리비에라 초현실 일러스트",
      en: "1960s Riviera Illustration",
      cat: "image",
      type: "drive",
      summary: "사진 속 인물을 길쭉한 얼굴·무표정의 유화풍 1960년대 리비에라 잡지 일러스트로 바꾸고, 동물 하나를 함께 등장시킨다.",
      when: "독특한 예술풍 프로필, 갤러리 포스터 느낌의 인물화.",
      prompt: `Surreal mid-century editorial illustration of an eccentric version of the person in the photo and a {{동물_예_greyhound}} inside a stylish {{장소_예_seaside_café}}, elongated proportions, exaggerated narrow faces, deadpan expressions, oversized accessories, bizarre fashionable atmosphere, painterly brush textures, distorted anatomy, subtle lowbrow surrealism, sophisticated absurdity, vivid retro color palette dominated by {{색1_예_tomato_red}}, {{색2_예_teal}}, and {{색3_예_mustard_yellow}}, expressive oil-painted strokes, fashionable vintage clothing, dramatic jewelry and eyewear, whimsical background characters softly blurred in distance, elegant café culture energy, cinematic composition, textured painted background, contemporary art gallery meets 1960s Riviera illustration, highly stylized editorial aesthetic, vertical composition 3:4`,
      tip: "참고 사진을 먼저 업로드한다. 원본은 동물·장소·색 3개가 빈칸이었고, 예시 값은 딸깍사전에서 채운 것이다.",
      tags: ["이미지", "레트로", "일러스트", "초현실", "참고 사진"],
      sources: [{ name: "내 드라이브: 1960s Riviera illustration Prompt.pdf", url: "https://drive.google.com/file/d/1x8X1Xcs_gu51v2NDX3obr0RUM2_7IcRT/view" }],
      drive: { fileId: "1x8X1Xcs_gu51v2NDX3obr0RUM2_7IcRT", title: "1960s Riviera illustration Prompt.pdf", modifiedTime: "2026-06-05T11:01:23.620Z" },
    },
    {
      id: "drive-wet-hair-portrait",
      title: "젖은 머리 시네마틱 클로즈업",
      en: "Wet-Hair Over-the-Shoulder Portrait",
      cat: "image",
      type: "drive",
      summary: "어두운 배경에서 어깨 너머로 카메라를 응시하는 젖은 머리 인물의 초근접 사진. 모공까지 보이는 가공 없는 피부 질감이 핵심.",
      when: "강렬한 화보·앨범 커버풍 인물 사진. 얼굴 사진 2~3장을 올릴 수 있는 이미지 모델.",
      prompt: `An ultra-high-resolution 8K photorealistic portrait photograph, meticulously capturing the exact pose, expression and every specific detail. The {{인물_예_woman}} is in an extreme close-up "over the shoulder" pose, turning the head to look directly into the camera lens with an intense, piercing, defiant gaze. The head is tilted slightly down and to the side.

Hair: wet, messy and tousled, with several damp strands falling over the face and forehead, specifically covering parts of the left eye and cheek.

Skin and face: raw, detailed and textured, completely avoiding a "perfected" or airbrushed look. Visible pores, natural skin imperfections, fine facial peach fuzz, natural shadows under the eyes, and a raw, damp, slightly oily skin texture, all hyper-detailed and enhanced by the lighting.

Mouth: full lips slightly parted and wet (gloss or natural moisture), keeping the mesmerizing expression. Only the bare shoulders and the top of the chest are visible, also with wet skin texture.

Lighting and environment:
Light: the scene is bathed in cinematic lighting, creating deep, dramatic shadows that define the facial contours.
Background: a completely dark space.

Technical specs:
Equipment: shot on a full-frame Canon EOS R5 DSLR with an 85mm f/1.8 lens for ultra-sharp detail on the face and eyes.
Film aesthetic: "shot on 35mm lens" style, with natural film grain and texture for an authentic, raw look.
Depth of field: realistic and shallow, face in sharp focus, background gradually melting into darkness.

Negative prompt: completely avoid a studio look, cliché influencer poses, overly perfect skin or body, artificial or soft studio lighting, obvious AI aesthetic, 3D rendering, illustration or digital art. The final image must be indistinguishable from a real, spontaneous photograph, even when zoomed in.`,
      tip: "Gemini나 ChatGPT에 밝게 찍힌 내 얼굴 사진 2~3장을 올린 뒤 붙여 넣는다. 원본은 포르투갈어였고 이미지 모델이 더 정확하도록 영어로 옮겼다(원본의 판매 링크는 뺐다).",
      tags: ["이미지", "인물 사진", "시네마틱", "참고 사진", "사실적"],
      sources: [{ name: "내 드라이브: 2305 carrocel .pdf", url: "https://drive.google.com/file/d/1Y0vUnIu6AUeVQvqSHiPlK8ctB3WmqXsy/view" }],
      drive: { fileId: "1Y0vUnIu6AUeVQvqSHiPlK8ctB3WmqXsy", title: "2305 carrocel .pdf", modifiedTime: "2026-06-05T16:42:13.301Z" },
    },
    {
      id: "drive-3d-city-ticket",
      title: "도시 티켓 3D 여행 포스터",
      en: "3D City Ticket Poster",
      cat: "image",
      type: "drive",
      summary: "손에 든 교통 티켓에서 그 도시의 미니어처 풍경과 대표 교통수단이 튀어나오는 여행 포스터. 사진과 손그림 낙서를 섞는다.",
      when: "여행 계획·여행 후기 SNS 이미지, 도시 소개 썸네일.",
      prompt: `Create a highly detailed, premium travel-art illustration featuring a hand holding a {{티켓_예_London_Oyster_card}} in the foreground. The ticket acts as a portal to {{도시_예_London}}, with a realistic miniature city scene emerging from the ticket.

A signature transportation element ({{교통수단_예_red_double-decker_bus}}) breaks out of the ticket frame in 3D perspective, extending toward the viewer. Behind the ticket, one iconic landmark ({{랜드마크_예_Big_Ben}}) rises prominently and realistically, becoming the main architectural focal point.

Surrounding the scene are only 3–4 clean hand-drawn doodle elements representing the city's identity, such as district names, local symbols, or famous locations. Use minimal doodles, lots of negative space, and avoid clutter.

Include tiny realistic people interacting with the scene, such as commuters, tourists, street vendors, cyclists, or photographers, scaled appropriately to create a miniature-world effect.

Style: photorealistic travel photography combined with elegant black-ink sketchbook doodles. Clean composition, premium editorial design, soft warm lighting, shallow depth of field, realistic textures, subtle shadows, Instagram-worthy travel artwork.

Composition hierarchy:
1. Emerging vehicle 2. Hero landmark 3. Ticket/pass 4. Minimal doodle elements

Avoid: crowded layouts, excessive text, too many landmarks, busy backgrounds, duplicated symbols, excessive arrows, stickers, or decorative icons.

Aspect ratio: 1:1 square. Quality: ultra-detailed, cinematic, sharp focus, professional travel poster aesthetic.`,
      tip: "사진 업로드 없이 쓴다. 서울이면 티켓 T-money card, 교통수단 Seoul subway train, 랜드마크 N Seoul Tower처럼 채운다. 랜드마크는 하나만 넣어야 깔끔하다.",
      tags: ["이미지", "여행", "포스터", "미니어처", "3D"],
      sources: [{ name: "내 드라이브: 3D City Ticket Poster Prompt.pdf", url: "https://drive.google.com/file/d/1YTCAIVjEzp4G2t070PWyrPR0sGsoXY5D/view" }],
      drive: { fileId: "1YTCAIVjEzp4G2t070PWyrPR0sGsoXY5D", title: "3D City Ticket Poster Prompt.pdf", modifiedTime: "2026-06-07T15:42:32.516Z" },
    },
    {
      id: "drive-designer-toy-poster",
      title: "디자이너 토이 3D 포스터",
      en: "3D Designer Toy Poster",
      cat: "image",
      type: "drive",
      summary: "사진 속 인물을 스티커·핀·패치로 꾸민 한정판 비닐 피규어로 바꾸고, 옷 색을 배경으로 쓴 잡지 표지풍 포스터를 만든다.",
      when: "캐릭터 굿즈 콘셉트, 개성 있는 프로필 포스터.",
      prompt: `Transform the input image into a premium designer collectible-art toy aesthetic. Preserve the subject's identity, pose, composition, and key features, but reinterpret everything as a highly detailed stylized vinyl/resin character.

Features: Cute yet sophisticated designer toy proportions. Large expressive eyes with subtle side-glance attitude. Smooth polished skin and soft sculpted facial features. High-end 3D render quality. Hyper-detailed materials and textures. Soft ambient global illumination. Studio-grade lighting with gentle bloom. Slightly exaggerated facial proportions. Clean toy-like surface finish. Premium collectible figurine appearance.

Styling: Add playful graphic stickers, pins, patches, charms, decals that match the subject's personality. Decorative details should feel curated and collectible, not random. Fashion and clothing should remain inspired by the original image but elevated into designer-toy aesthetics. Rich layered materials such as knit fabrics, glossy plastics, enamel pins, embroidered patches, metallic jewelry, and soft textiles. Subtle freckles, texture details, and micro-surface imperfections for realism.

Composition: Centered portrait framing. Magazine-cover presentation. Bold oversized typography. Modern editorial layout. Minimal geometric UI elements. Limited edition collectible packaging design language. Clean visual hierarchy. Luxury streetwear toy-brand aesthetic.

Color System: Extract the dominant color from the outfit. Use that color as the primary background gradient. Create monochromatic harmony between background and wardrobe. Add small complementary accent colors through stickers and accessories. Vibrant but cohesive palette.

Rendering: Ultra-detailed 3D character render. Octane/Redshift/Cinema4D quality. Sharp focus. High contrast. Soft depth of field. Commercial toy photography. Luxury collectible product shot. Premium designer art toy aesthetic. Contemporary street-culture collectible design.

Ratio 4:5. Name: {{포스터에_넣을_이름_예_CR7}}`,
      tip: "참고 사진을 먼저 업로드한다. 마지막 이름이 포스터의 큰 글자로 들어간다.",
      tags: ["이미지", "3D 캐릭터", "피규어", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Designer Toy Poster Prompt.pdf", url: "https://drive.google.com/file/d/1PlEX2nUtAvRr12awPGg1TvoutL23X2SJ/view" }],
      drive: { fileId: "1PlEX2nUtAvRr12awPGg1TvoutL23X2SJ", title: "3D Designer Toy Poster Prompt.pdf", modifiedTime: "2026-06-02T05:52:11.111Z" },
    },
    {
      id: "drive-3d-family-portrait",
      title: "3D 애니메이션 가족사진",
      en: "3D Family Portrait",
      cat: "image",
      type: "drive",
      summary: "가족사진을 위에서 내려다보는 각도의 귀여운 3D 애니메이션 전신 초상으로 바꾼다. 벽에는 하트·별 손그림과 'Yay!' 말풍선.",
      when: "가족 기념일·연하장·프로필. 인원수에 상관없이 쓸 수 있다.",
      prompt: `Create a vertical 4:5 full-body family portrait in a premium high-quality stylized 3D animated illustration style. Use the uploaded photo as the subject reference and keep each person clearly recognizable through their facial structure, hairstyle, glasses if present, age, feel, and natural expression, while converting them into a polished cute 3D animated look. The rendering should feel refined, detailed, soft, and high-end, with natural skin shading, detailed hair strands, realistic fabric texture, and smooth cinematic polish. Avoid any plastic, waxy, toy-like, or cheap CGI appearance.

Camera Angle & Framing — Strict: Use a clearly elevated high-angle camera view, as if the camera is positioned above the family and tilted downward toward them, not at eye level. This perspective must create a playful visual effect: faces and upper bodies appear slightly larger, the floor and rug are visibly seen beneath them, and the full bodies taper naturally toward the feet. Keep the family large in the frame, filling most of the composition from top to bottom. Show everyone head to toe, but avoid loose framing, excess empty wall, or a front-facing formal portrait look.

Family Placement & Pose: This prompt should work for any number of family members. Arrange them in a tight, affectionate cluster with a warm, joyful close-family feel. If children are present, place them toward the center/front of the group, not pushed to the side. Adults should stand slightly behind or around them, with natural affectionate gestures such as arms resting around shoulders, backs, or waists. Everyone should look directly toward the camera with bright, genuine, happy smiles. The pose should feel lively, loving, and candid, not stiff, symmetrical, or studio-formal.

Character Design: Use a cute premium animated character style with slightly oversized expressive eyes, softly rounded facial forms, fuller charming head proportions, rich voluminous hair, and lively joyful facial emotion. Keep the characters adorable and expressive, but still refined and elegant.

Outfits: Keep the outfit vibe connected to the input, but when clothing is too plain, refine it into modern, clean, stylish family-casual fashion: soft cardigans, knit sweaters, neat blouses, denim jackets, striped inner tops, fitted trousers, loafers, simple sneakers. The clothing should look polished, age-appropriate, and visually coordinated without feeling overstyled.

Background & Doodles: Place the family in a clean cozy indoor setting with a warm beige wall, light wooden floor, a simple cream rug with brown geometric border patterns, and a small softly blurred potted plant in one corner. Keep the room minimal and uncluttered. Around the family, add playful hand-drawn wall doodles using bold dark-brown linework with a few warm colored accents, including pink or red hearts, yellow stars, spark marks, small celebratory doodles, and a tiny sketched family drawing. Add clear handwritten speech bubbles such as "{{말풍선1_예_Yay!}}" and "{{말풍선2_예_Family!}}" arranged around the subjects without covering any faces or bodies.

Color & Lighting: Use rich, warm, cheerful colors, not washed-out or dull tones. The scene should feel bright, cozy, inviting, and emotionally warm, with balanced accents of beige, cream, pink, denim blue, warm brown, black, and soft red/yellow doodle highlights. Use soft warm indoor lighting with gentle face highlights, natural shadows under the feet, subtle edge separation, and a polished premium finish.

Strict Result Goal: The final image should follow the top-down camera angle, tight frame-filling composition, cute premium 3D proportions, rich warm color palette, playful doodle wall, minimal cozy background, and affectionate family energy, while preserving the uploaded family members' recognizable identities and arrangement.`,
      tip: "가족 전원이 나온 사진 한 장을 업로드한다. 말풍선 문구는 한글보다 짧은 영어가 깨지지 않는다.",
      tags: ["이미지", "3D 캐릭터", "가족", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Family Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1-RzZUKEwVLw9ODv_QYdgXcFnNkkz1eJo/view" }],
      drive: { fileId: "1-RzZUKEwVLw9ODv_QYdgXcFnNkkz1eJo", title: "3D Family Portrait Prompt.pdf", modifiedTime: "2026-06-01T16:36:21.290Z" },
    },
    {
      id: "drive-3d-pencil-illustration",
      title: "연필 스케치 앞 3D 캐릭터",
      en: "3D Pencil Illustration",
      cat: "image",
      type: "drive",
      summary: "종이에 그린 거대한 연필 스케치(하품하는 나)를 배경으로, 그 앞에 픽사풍 3D 캐릭터인 내가 서 있는 이미지.",
      when: "짧고 간단하게 재미있는 프로필을 만들 때.",
      prompt: `Create a hand-drawn pencil illustration of the person in the uploaded photo {{스케치_속_동작_예_yawning}} on paper, as background. Add a 3D Pixar style render of the same person standing casually in front of the giant hand-drawn pencil illustration. Soft cinematic lighting. 8K resolution. 3:4 ratio`,
      tip: "참고 사진을 먼저 업로드한다. 원본의 [foto] 자리를 '업로드한 사진 속 인물'로 바꾸고, 스케치 속 동작(원본: yawning)을 빈칸으로 만들었다.",
      tags: ["이미지", "3D 캐릭터", "스케치", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Pencil illustration Prompt.pdf", url: "https://drive.google.com/file/d/1HiCimESSDy-GrS5A2CdYvjDVAP57O0Rm/view" }],
      drive: { fileId: "1HiCimESSDy-GrS5A2CdYvjDVAP57O0Rm", title: "3D Pencil illustration Prompt.pdf", modifiedTime: "2026-06-02T22:24:23.397Z" },
    },
    {
      id: "drive-pixar-companion",
      title: "실사 인물 + 3D 분신 투샷",
      en: "3D Pixar Companion",
      cat: "image",
      type: "drive",
      summary: "원본 사진 속 실제 인물은 그대로 두고, 그 옆에 같은 옷을 입은 어깨 높이의 픽사풍 3D 분신을 추가해 서로 어울리게 한다.",
      when: "기존 사진에 재미를 더할 때, SNS 반응용 이미지.",
      prompt: `Create a premium high-quality 3D caricature companion of the person in the reference image while keeping the original realistic person fully present and untouched. The realistic person must remain photorealistic, highly detailed and faithful to the original photo. Create a stylized 3D caricature version of the SAME person standing beside them. Preserve the same: outfit, hairstyle, accessories, fashion styling, identity, facial resemblance, attitude and vibe.

The caricature must have: large expressive eyes, slightly oversized head, smooth cinematic skin, Pixar/Disney-inspired premium 3D styling, smaller body proportions, but still look fashionable and recognizable, NOT childish, toy-like or baby-sized.

IMPORTANT: The caricature height should be approximately shoulder to ear level of the real person, never tiny or child-sized. The caricature and real person must be physically and emotionally interacting naturally, for example: {{상호작용_예_holding_hands_and_looking_at_each_other}}. The caricature should feel like a living animated version of the same person existing in the same world.

Preserve original scene, lighting and perspective whenever possible. Professional photography composition, cinematic lighting, realistic shadows, luxury editorial realism mixed with premium stylized 3D animation. No tiny companion, no side mascot, no disconnected pose, no separate standing character, no toy proportions, no plastic doll look, no replacing the original person.`,
      tip: "원본 사진을 먼저 업로드한다. 상호작용 예: walking together, sharing an object, leaning, touching shoulder, mirroring pose, reacting to each other.",
      tags: ["이미지", "3D 캐릭터", "합성", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Pixar Companion Prompt.pdf", url: "https://drive.google.com/file/d/1GmcJ-oxz9UZGLvEJn9JacieTepAibWQO/view" }],
      drive: { fileId: "1GmcJ-oxz9UZGLvEJn9JacieTepAibWQO", title: "3D Pixar Companion Prompt.pdf", modifiedTime: "2026-06-13T16:33:31.345Z" },
    },
    {
      id: "drive-pixar-sticker-set",
      title: "3D 표정 스티커 9종 세트",
      en: "3D Pixar Sticker Set",
      cat: "image",
      type: "drive",
      summary: "내 얼굴로 웃음·윙크·하트 등 9가지 표정의 픽사풍 3D 스티커를 3×3 격자 한 장에 만든다.",
      when: "메신저 이모티콘, 개인 스티커 팩 시안.",
      prompt: `Create a premium Pixar-style 3D character sticker set that is clearly recognizable as the same person. Use the uploaded image as the ONLY facial reference.

Output Requirements: 3×3 grid layout (9 stickers total). Final aspect ratio: 4:5. Ultra high resolution (8K). Clean {{배경색_예_cream}} background. Each sticker is separated with clear spacing. Add a subtle drop shadow under each sticker for depth.

Character Identity (VERY IMPORTANT): MUST preserve exact facial structure, hairstyle, grooming details, and unique features from the uploaded image. Maintain high likeness accuracy. Do NOT over beautify or alter identity beyond recognition.

Style: Pixar-style 3D animation. Glossy, high-end rendering. Soft global illumination. Smooth shading. High-detail facial textures.

Framing: All stickers must be head and shoulders (portrait close-up) only. No full-body or mid-body shots allowed. Focus tightly on face and upper shoulders to emphasize expressions.

Outfit: Modern casual and slightly stylized clothing. Each sticker must have a different outfit (no repetition at all). Clean, minimal, and visually appealing for sticker use.

Expressions & Poses (9 variations): 1. Happy smile 2. Laughing 3. Cool (with sunglasses) 4. Angry/serious 5. Surprised 6. Thinking 7. Wink 8. Love (heart eyes and heart gesture) 9. Thumbs up

Sticker Design: Bold, clean outline. Slightly exaggerated cartoon proportions. Strong emphasis on facial expressions. Optimized for digital sticker platforms. Each sticker must have a smooth rounded bottom cutout (semi-curved base). No text.

Lighting: Soft studio lighting. Subtle rim light for depth and separation.

Goal: Create a highly engaging, cute, and expressive sticker pack that feels premium and collectable.`,
      tip: "얼굴이 정면으로 잘 보이는 사진 한 장을 업로드한다. 표정 목록(1~9)을 바꿔 원하는 세트를 만들 수 있다.",
      tags: ["이미지", "3D 캐릭터", "스티커", "이모티콘", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Pixar Sticker Set Prompt.pdf", url: "https://drive.google.com/file/d/1y_A7aGccsxmFFQFrubGvaJtGYP-dQ8yE/view" }],
      drive: { fileId: "1y_A7aGccsxmFFQFrubGvaJtGYP-dQ8yE", title: "3D Pixar Sticker Set Prompt.pdf", modifiedTime: "2026-05-20T23:09:22.658Z" },
    },

    /* ── 2026-12-02 묶음 2 ── */
    {
      id: "drive-pixar-travel-poster",
      title: "나라별 3D 폴라로이드 여행 포스터",
      en: "3D Pixar Travel Poster",
      cat: "image",
      type: "drive",
      summary: "나라 분위기 옷을 입은 귀여운 3D 캐릭터가 폴라로이드 액자 끝에 걸터앉아 셀카를 찍는 여행 기념 포스터.",
      when: "여행 기념·여행 계획 SNS 이미지, 나라 소개 콘텐츠.",
      prompt: `Create a premium collectible travel poster in a cute stylized 3D cartoon/Pixar-inspired aesthetic. Theme: {{나라_예_Japan}}. A charming {{성별_예_female}} country-inspired character is taking a cheerful selfie with a smartphone while sitting on the bottom edge of a large Polaroid photo frame, with one leg hanging outside the frame, creating a playful 3D pop-out effect.

Inside the Polaroid: A cozy room/travel scene inspired by {{나라_예_Japan}}. Authentic cultural elements, architecture, food, nature, crafts, and local lifestyle. Warm inviting lighting. Rich storytelling details. Character wearing modern fashion inspired by the country's colors and identity. Happy facial expression, large expressive eyes, detailed hair, highly appealing design. Camera angle like a social media selfie.

Outside the Polaroid: Soft premium gradient background using colors inspired by {{나라_예_Japan}}. Elegant hand-drawn monochrome doodles and travel icons related to the country: landmarks, flora, fauna, cultural symbols, local foods, transportation, maps, and decorative motifs. Clean composition with plenty of negative space. No clutter.

Typography: Large stylish handwritten country name at the top. Small national flag near the title. Short country slogan beneath. Inspirational handwritten quote on the Polaroid border.

Art Style: High-end 3D illustration. Collectible poster design. Ultra cute character design. Soft cinematic lighting. Detailed textures. Travel souvenir aesthetic. Vibrant yet tasteful colors. Premium social-media-ready artwork. Depth of field. Professional composition. 4K quality. Vertical poster format (4:5).

Important: The character should represent the spirit of the country through environment, fashion, colors, hobbies, and cultural elements rather than stereotypes. The country should be instantly recognizable through visual storytelling.`,
      tip: "내 사진을 먼저 업로드하면 캐릭터가 나를 닮는다. 같은 '나라' 빈칸이 세 곳에 들어가므로 한 번만 채우면 된다.",
      tags: ["이미지", "여행", "3D 캐릭터", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Pixar Travel Poster Prompt.pdf", url: "https://drive.google.com/file/d/18BrMBwhHHGFsSFG6A9hs6PZBWxZDIPXd/view" }],
      drive: { fileId: "18BrMBwhHHGFsSFG6A9hs6PZBWxZDIPXd", title: "3D Pixar Travel Poster Prompt.pdf", modifiedTime: "2026-06-25T11:13:44.270Z" },
    },
    {
      id: "drive-plastic-toy-render",
      title: "사진 그대로 플라스틱 피규어로",
      en: "3D Plastic Toy Render",
      cat: "image",
      type: "drive",
      summary: "구도·자세·조명은 사진 그대로 두고, 관절과 이음선이 보이는 매끈한 플라스틱 액션 피규어 질감으로만 바꾼다.",
      when: "새로 꾸미지 않고 '같은 사진의 장난감 버전'을 원할 때.",
      prompt: `Using the uploaded image as the ONLY reference, transform it into a high-end stylized 3D plastic toy render while STRICTLY preserving the exact same scene: same subject, same pose, same camera angle, same framing, same proportions, same lighting direction, same shadows, and same composition. The result must look like the exact same photo converted into a toy version, not reimagined.

Convert all subjects into a premium collectible toy aesthetic with molded plastic materials. Surfaces must be ultra-smooth, clean, and glossy with controlled specular highlights, like high-end designer toys or luxury figurines. Introduce realistic toy construction details:
• visible articulation joints at shoulders, elbows, hips, and knees (clean, circular or segmented toy joints)
• subtle seam lines along limbs and body parts
• optional minimal face segmentation lines (very subtle, like premium action figures, not exaggerated)
• joints must feel integrated and believable, not breaking anatomy

Skin becomes smooth synthetic plastic (no pores, no imperfections) while preserving exact identity and facial structure. Eyes slightly glossy like painted toy eyes. Clothing transforms into coated/plastic-like materials (latex, rubberized, molded fabric) while keeping the exact same design, folds, and structure—no redesign.

Lighting must remain identical to the original image (same direction, intensity, and shadows) but refined into soft studio-like CGI with clean highlight roll-off. No HDR, no dramatic contrast.`,
      tip: "사진을 먼저 업로드한다. 'STRICTLY preserving'과 'not reimagined'가 구도를 지키는 핵심 문장이다.",
      tags: ["이미지", "피규어", "3D", "스타일 변환", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Plastic Toy Render Prompt.pdf", url: "https://drive.google.com/file/d/1tXuqCRVIF6Z_MoSe1ma9XNagLVwb3IcO/view" }],
      drive: { fileId: "1tXuqCRVIF6Z_MoSe1ma9XNagLVwb3IcO", title: "3D Plastic Toy Render Prompt.pdf", modifiedTime: "2026-06-12T05:20:10.187Z" },
    },
    {
      id: "drive-marker-doodle-sketch",
      title: "대충 그린 마커 낙서 초상",
      en: "Messy Marker Doodle Sketch",
      cat: "image",
      type: "drive",
      summary: "사진 속 인물을 일부러 엉성하게 그린 90년대풍 마커·크레용 낙서로 바꾼다. 도시 배경과 비둘기·쥐까지 대충.",
      when: "웃긴 밈용 프로필, 친구 생일 축하 이미지.",
      prompt: `Make it look like: a quick sketch using an expensive marker or crayon, messy, rough, childlike yet cool style, messy perspective, proportions slightly exaggerated facial features.

Add: modern day cartoon background (like buildings, trees, street signs, pigeons & rats, add "{{배경_글자_예_Brooklyn,_New_York}}"), random sketchy lines and details, uneven coloring and visible strokes.

Style: looks like a lazy drawing, not polished, humorous and a bit stupid-looking, meme-like, casual, 90's style.

Do NOT: make it realistic.`,
      tip: "사진을 먼저 업로드한다. 배경 글자를 내가 사는 동네 이름으로 바꾸면 더 재밌다.",
      tags: ["이미지", "낙서", "밈", "일러스트", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Posters/ Doodles Prompt.pdf", url: "https://drive.google.com/file/d/1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb/view" }],
      drive: { fileId: "1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb", title: "3D Posters/ Doodles Prompt.pdf", modifiedTime: "2026-06-05T16:43:24.364Z" },
    },
    {
      id: "drive-fashion-caricature-sketch",
      title: "패션 풍자 캐리커처 스케치",
      en: "Grotesque Fashion Caricature Sketch",
      cat: "image",
      type: "drive",
      summary: "인물을 팔다리가 길게 과장된 풍자 패션 스케치로 그리고, 주변에 손글씨 메모·화살표·엉뚱한 성격 분석을 붙인다.",
      when: "개성 있는 일러스트 프로필, 친구 놀리기용 그림.",
      prompt: `Turn the person from the photo into a grotesque humorous fashion caricature sketch. Strongly exaggerated anatomy, elongated proportions, expressive crooked hands, dramatic face, awkward elegant posture, satirical fashion energy, messy ink lines, rough watercolor, sketchbook style, vintage magazine illustration on beige aged paper. Add handwritten {{메모_언어_예_Russian}} notes, arrows, funny observations, doodles, and absurd personality analysis around the character. Translate all words in English as well.`,
      tip: "사진을 먼저 업로드한다. 메모 언어는 원본이 러시아어였다. 한국어는 글자가 깨지기 쉬워서 영어나 다른 외국어가 낫다.",
      tags: ["이미지", "캐리커처", "스케치", "일러스트", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Posters/ Doodles Prompt.pdf", url: "https://drive.google.com/file/d/1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb/view" }],
      drive: { fileId: "1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb", title: "3D Posters/ Doodles Prompt.pdf", modifiedTime: "2026-06-05T16:43:24.364Z" },
    },
    {
      id: "drive-sketchbook-character-page",
      title: "자유 스케치북 캐릭터 페이지",
      en: "Free Sketchbook Character Page",
      cat: "image",
      type: "drive",
      summary: "흰 종이 위에 전신·얼굴 클로즈업·낙서·SD(치비) 버전을 자유롭게 흩뿌린, 일러스트레이터의 스케치북 한 장.",
      when: "캐릭터의 성격·유머를 보여주고 싶을 때. 정돈된 캐릭터 시트보다 자연스러운 느낌.",
      prompt: `Please draw the character in the image, "{{캐릭터_이름_예_Ken}}", in a free and stripped sketch style. On a bright white background, freely distribute full-body drawings, face close-ups, small scribbles, full-body sketches and chibi/deformed versions, so that the page conveys the character's humour and personality. Don't do it like an organised character sheet, but like a sketchbook full of information drawn at will by an illustrator and then stacked.`,
      tip: "사람 사진이나 캐릭터 그림을 먼저 업로드한다.",
      tags: ["이미지", "스케치", "캐릭터", "치비", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Posters/ Doodles Prompt.pdf", url: "https://drive.google.com/file/d/1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb/view" }],
      drive: { fileId: "1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb", title: "3D Posters/ Doodles Prompt.pdf", modifiedTime: "2026-06-05T16:43:24.364Z" },
    },
    {
      id: "drive-night-city-collage",
      title: "밤거리 화보 콜라주 포스터",
      en: "Moody Night City Collage Poster",
      cat: "image",
      type: "drive",
      summary: "같은 인물의 여러 컷을 밤거리 배경에 스크랩북처럼 겹친 잡지 표지풍 콜라주. 금색·검정 톤, 젖은 바닥 반사.",
      when: "화보·앨범 커버 느낌의 개인 포스터.",
      prompt: `A dark moody {{테마_예_zodiac}} collage poster of the person in the uploaded photo, wearing {{스타일_예_sunglasses_and_luxury_streetwear}}, posing in multiple shots around a nighttime {{도시_예_New_Orleans}} aesthetic. Editorial magazine-cover style with gritty cinematic lighting, warm gold and black tones, glossy wet pavement reflections, luxury urban vibe, layered scrapbook composition.`,
      tip: "사진을 먼저 업로드한다. 원본은 특정 인물 묘사(드레드록·문신)였는데, 업로드한 사진 속 인물을 쓰도록 바꾸고 테마·스타일·도시를 빈칸으로 만들었다.",
      tags: ["이미지", "콜라주", "포스터", "화보", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Posters/ Doodles Prompt.pdf", url: "https://drive.google.com/file/d/1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb/view" }],
      drive: { fileId: "1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb", title: "3D Posters/ Doodles Prompt.pdf", modifiedTime: "2026-06-05T16:43:24.364Z" },
    },
    {
      id: "drive-game-shop-skin-card",
      title: "게임 아이템샵 스킨 카드",
      en: "Game Item Shop Character Card",
      cat: "image",
      type: "drive",
      summary: "내 얼굴로 만든 캐릭터가 배틀로얄 게임 아이템샵의 판매 스킨처럼 보이는 카드. 파란 그라데이션·등급 띠·가격 표시.",
      when: "게이머 친구 선물, 재미용 프로필.",
      prompt: `Create a hyper-realistic {{게임_예_Fortnite}} Item Shop character card using the uploaded photo as the exact face reference. Keep the same item shop layout with blue gradient background, rarity banner, in-game currency pricing, cosmetic item icons on the left, and full-body character render on the right. Transform the person into a stylish urban game skin with realistic proportions and detailed clothing inspired by modern streetwear and athlete fashion.`,
      tip: "얼굴 사진을 먼저 업로드한다. 개인 재미용으로만 쓰고, 게임 공식 이미지처럼 배포하지 않는다.",
      tags: ["이미지", "게임", "캐릭터 카드", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Posters/ Doodles Prompt.pdf", url: "https://drive.google.com/file/d/1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb/view" }],
      drive: { fileId: "1JlwBhgXNm06h-Vbh0jq13_HPoDuSwcTb", title: "3D Posters/ Doodles Prompt.pdf", modifiedTime: "2026-06-05T16:43:24.364Z" },
    },
    {
      id: "drive-3d-sculptural-portrait",
      title: "조형 의자 3D 월간 포스터",
      en: "3D Sculptural Portrait",
      cat: "image",
      type: "drive",
      summary: "같은 색 옷을 입은 내가 커다란 조형 의자에 앉아 있고, 뒤에 'Welcome to JULY' 같은 큰 글자가 깔린 미니멀 3D 포스터.",
      when: "월초 인사·이벤트 공지·SNS 커버 이미지.",
      prompt: `Create a modern 3D promotional poster using my uploaded photo as the facial reference. Preserve my exact facial features, skin tone, and face shape. Place me sitting confidently on a stylish oversized {{색_예_dark_green}} sculptural chair, wearing {{색_예_dark_green}} sweatshirt and sweatpant outfit with white sneakers. Use a clean gradient {{배경색_예_green}} background with soft abstract 3D shapes, floating glossy spheres, and subtle studio lighting. Add large, bold white typography behind me that reads "{{큰_글자_예_JULY}}", with elegant handwritten text above it saying "{{손글씨_예_Welcome_to}}". Do not include any other text, logos, dates, watermarks, or branding. The composition should be minimal, premium, vibrant, and social-media-ready with a luxury graphic design aesthetic, ultra-sharp details, soft shadows, photorealistic quality, and 8K resolution.`,
      tip: "얼굴 사진을 먼저 업로드한다. 달마다 큰 글자와 색만 바꿔 시리즈로 만들기 좋다.",
      tags: ["이미지", "3D", "포스터", "타이포그래피", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Sculptural Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1mQtB2dczucg3ucbd5thrhyBmBkTPTBUF/view" }],
      drive: { fileId: "1mQtB2dczucg3ucbd5thrhyBmBkTPTBUF", title: "3D Sculptural Portrait Prompt.pdf", modifiedTime: "2026-07-01T14:47:20.763Z" },
    },
    {
      id: "drive-3d-travel-diorama",
      title: "나라별 3D 여행 디오라마 피규어",
      en: "3D Travel Diorama",
      cat: "image",
      type: "drive",
      summary: "그 나라 대표 의상을 입은 픽사풍 내 피규어가 둥근 받침대 가운데 서 있고, 주변을 랜드마크 미니어처 10여 개가 둘러싼 박물관 기념품.",
      when: "여행 기념, 나라별 시리즈 콘텐츠.",
      prompt: `Use the person from the reference image as the main character. Preserve recognizable facial features, eye color, hair color and style, skin tone, age range and overall likeness. Transform the character into a full-body Pixar-style collectible figurine. Large expressive Pixar eyes, charming smile, stylized proportions, slightly oversized head, elegant animated-movie appearance, premium 3D character design, highly detailed sculpted figurine, realistic hair texture translated into Pixar-quality styling. {{성별_예_Female}} character.

[COUNTRY: {{나라_예_ITALY}}]

[OUTFIT] Dress the character in the most instantly recognizable, culturally iconic traditional or fashion-forward outfit associated with {{나라_예_ITALY}}. The clothing, accessories, colors, patterns, fabrics, footwear, and styling must all be deeply specific to {{나라_예_ITALY}} — drawing from its history, culture, fashion identity, and national symbols. Every detail from head to toe must make it unmistakably clear this character belongs to {{나라_예_ITALY}}. The outfit must immediately communicate "{{나라_예_ITALY}}" at first glance.

[DIORAMA] Create a premium museum-quality circular travel diorama. The entire scene sits on a single round pedestal. The character is standing full height in the center of the pedestal. Everything must physically fit on the base. No cropped body. No bust. No half-body portrait. Full figurine visible from head to feet. Around the character, place 10–12 miniature scale models of the most iconic landmarks, street elements, nature features, vehicles, food stalls, cultural symbols, flags, flora, and architectural details uniquely associated with {{나라_예_ITALY}}. Every miniature must be instantly recognizable as belonging to {{나라_예_ITALY}} and no other country. All landmarks and props must be miniature scale models physically attached to the pedestal. No distant horizon. No panoramic background. No landscape extending into the distance. No open sky. No depth beyond the display. The edge of the circular pedestal must be clearly visible. The scene should resemble a handcrafted luxury souvenir sold in an elite museum gift shop. Compact composition. Dense arrangement of miniatures. Everything contained within the display. Front plaque on pedestal: "{{나라_예_ITALY}}".`,
      tip: "사진을 먼저 업로드한다. 원본의 여성용(ROME)·남성용(USA) 두 버전을 성별·나라 빈칸으로 합쳤다. 여성용에는 ROME과 FRANCE가 섞여 있고 'blue eyes'가 고정돼 있어서, 남성용 문장(눈 색·머리색 유지)을 기준으로 삼았다.",
      tags: ["이미지", "여행", "디오라마", "피규어", "참고 사진"],
      sources: [{ name: "내 드라이브: 3D Travel Diorama Poster Prompt.pdf", url: "https://drive.google.com/file/d/1TlQQK2hcmR8Rjg87XSa0rUJOZ6OH8Wph/view" }],
      drive: { fileId: "1TlQQK2hcmR8Rjg87XSa0rUJOZ6OH8Wph", title: "3D Travel Diorama Poster Prompt.pdf", modifiedTime: "2026-06-24T23:58:03.186Z" },
    },
    {
      id: "drive-lighting-grid-3x3",
      title: "조명 9종 비교 그리드",
      en: "3x3 Varied Lighting Grid",
      cat: "image",
      type: "drive",
      summary: "같은 인물·같은 자세로 루프·스플릿·버터플라이·블라인드 그림자 등 조명 9가지를 3×3으로 비교하는 한 장.",
      when: "인물 사진 조명 공부, 프로필 사진에 어울리는 조명 고르기.",
      prompt: `A 3x3 photo grid presented as a single image on a dark grey background. Each of the nine grid cells contains a different portrait of the same subject from the uploaded image, maintaining the perfect character consistency, outfit and pose across all panels. Below each individual portrait, a clean sans-serif text label with a number and name is clearly displayed.

The grid layout and lighting setups are:

- Top row, left to right:
Loop Lighting (flattering 3/4 light with a small loop of shadow from the nose onto the cheek)
Hardlight Frontal Flash (direct front-facing, harsh flashlight with deep frontal shadows)
Split Lighting (dramatic light on only one side of the face, leaving the other side completely dark)

- Middle row, left to right:
Butterfly Lighting (classic symmetrical light from the front, slightly high, with a small shadow under the nose)
Gobo Pattern (Venetian Blind) (light projected through Venetian blinds, creating linear shadows across the face and clothes; the shadow can also be seen on the background)
Under-Lighting (Uplight) (light coming from below, creating reverse shadows and a moody look)

- Bottom row, left to right:
Golden Hour / Warm Light (bathed in soft, golden, warm light from a side angle)
Dramatic Spotlight (hard, narrow circular beam of light, with a deep chiaroscuro effect and crushed blacks)
Neutral Kelvin Rim Light (intense backlighting with no front fill, creating a distinct glowing outline around the hair and shoulders, leaving the face in darkness, against a black background)

The perspective and features remain identical in all panels, with only the specified lighting changing to match the label.`,
      tip: "사진을 먼저 업로드한다. 마음에 드는 칸의 조명 이름을 다른 인물 프롬프트에 그대로 넣어 쓰면 된다.",
      tags: ["이미지", "조명", "인물 사진", "그리드", "참고 사진"],
      sources: [{ name: "내 드라이브: 3x3 Varied Lighting Grid Prompt.pdf", url: "https://drive.google.com/file/d/1WQ0Yx-dpsc3noZN7AvOBFDE58P-b8Czn/view" }],
      drive: { fileId: "1WQ0Yx-dpsc3noZN7AvOBFDE58P-b8Czn", title: "3x3 Varied Lighting Grid Prompt.pdf", modifiedTime: "2026-07-27T07:19:26.432Z" },
    },
    {
      id: "drive-photobooth-grid-4x4",
      title: "흑백 포토부스 표정 16컷",
      en: "4x4 Photobooth Expression Grid",
      cat: "image",
      type: "drive",
      summary: "같은 얼굴로 웃음·찡그림·메롱 등 16가지 표정을 찍은 흑백 포토부스 4×4 그리드. JSON 형식 프롬프트.",
      when: "재미있는 프로필, 인생네컷 느낌의 기념 이미지.",
      prompt: `{
  "generation_request": {
    "meta_data": {
      "task_type": "black_and_white_photobooth_expression_grid_4x4",
      "language": "en",
      "priority": "highest"
    },
    "input": {
      "mode": "image_to_image",
      "reference_image_usage": "very_high",
      "preserve_identity": true,
      "preserve_facial_features": true,
      "preserve_hairstyle": true,
      "notes": "Use the reference as the primary anchor. Create a black-and-white photobooth-style expression grid. Keep the same {{인물_예_adult woman}} identity and hair. Each panel should show a different facial expression. Minimal background, direct photobooth flash look, natural skin texture."
    },
    "output": {
      "aspect_ratio": "1:1",
      "resolution": "ultra_high",
      "num_images": 1,
      "layout": { "type": "grid", "rows": 4, "cols": 4, "gutter": "thin", "panel_consistency": "high" },
      "sharpness": "crisp_photobooth",
      "grain": "subtle_analog_bw"
    },
    "scene": {
      "concept": "classic photobooth contact sheet with expressive faces",
      "environment": "plain neutral backdrop, no props",
      "lighting": {
        "style": "direct photobooth flash",
        "key_light": "front flash, slightly hard but flattering",
        "shadows": "soft short shadows behind subject",
        "avoid": "cinematic side light, dramatic backgrounds"
      },
      "camera": { "lens": "50mm", "distance": "tight head-and-shoulders framing", "focus": "eyes sharp in every panel" }
    },
    "subject": {
      "type": "{{인물_예_adult woman}}",
      "wardrobe": "{{의상_예_simple black t-shirt, no logos}}",
      "hair": "keep same hairstyle across all panels",
      "makeup": "minimal, natural",
      "anatomy_rules": "correct facial proportions, no warped eyes/mouth"
    },
    "expression_set": {
      "panel_01": "scrunched smile, eyes squeezed slightly",
      "panel_02": "intense stare with fingers framing eyes",
      "panel_03": "big laugh, mouth open, joyful",
      "panel_04": "bored / unimpressed face, chin in hands",
      "panel_05": "sad pout, watery eyes look",
      "panel_06": "goofy face with both hands making small horns above head",
      "panel_07": "playful tongue out, cheeky grin",
      "panel_08": "angry glare, eyebrows down",
      "panel_09": "flirty look, hand touching cheek",
      "panel_10": "surprised wide eyes, mouth slightly open",
      "panel_11": "fake scream / excited shout, hands near face",
      "panel_12": "mischievous grin with claw-like hand pose",
      "panel_13": "confused frown, lips pressed",
      "panel_14": "crying face, hands on head, dramatic",
      "panel_15": "tongue out with eyes closed, playful",
      "panel_16": "duck face with small devil horns gesture"
    },
    "style": { "color": "pure black and white", "contrast": "medium-high", "background": "flat gray", "finish": "slight photobooth grain, clean edges" },
    "quality_control": {
      "identity_lock": "strict",
      "hands_priority": "high",
      "avoid": ["extra fingers", "missing fingers", "deformed hands", "warped face", "uneven eyes", "melted mouth", "plastic skin", "text", "watermark", "logo"]
    },
    "negative_prompt": ["color", "sepia", "overly cinematic lighting", "beauty retouch plastic skin", "low resolution", "blur", "distorted anatomy"]
  }
}`,
      tip: "얼굴 사진을 먼저 업로드한다. 원본의 여성용·남성용 두 버전을 '인물'·'의상' 빈칸으로 합쳤다(남성은 young man, plain t-shirt or hoodie). 빈칸 값에는 따옴표(\")를 넣지 않는다 — JSON이 깨진다.",
      tags: ["이미지", "인물 사진", "표정", "그리드", "JSON 프롬프트"],
      sources: [{ name: "내 드라이브: 4x4 Photobooth Expression Grid Prompt.pdf", url: "https://drive.google.com/file/d/1_UFR7r23xGx7uYTNK2wfY5obLmrxJmP5/view" }],
      drive: { fileId: "1_UFR7r23xGx7uYTNK2wfY5obLmrxJmP5", title: "4x4 Photobooth Expression Grid Prompt.pdf", modifiedTime: "2026-07-14T16:35:17.021Z" },
    },
    {
      id: "drive-collage-ad-poster",
      title: "Z세대 콜라주 광고 포스터",
      en: "Advertising Collage Poster",
      cat: "image",
      type: "drive",
      summary: "모델 사진 뒤에 브랜드 색 물감 덩어리와 손그림 요소를 겹친, 거칠고 에너지 넘치는 인스타그램 광고용 디지털 콜라주.",
      when: "브랜드·가게 SNS 광고, 이벤트 홍보 이미지.",
      prompt: `{{브랜드_이름}}. Act as a Social Media Art Director and Digital Collage Artist specializing in bold, youth-oriented brand content for Instagram and digital campaigns.

CONCEPTUAL FRAMEWORK
Create a dynamic digital collage that merges fashion photography with graphic design chaos. This is controlled rebellion – a composition that feels spontaneous and energetic while maintaining brand coherence. The aesthetic is anti-polished: torn edges, layered textures, hand-drawn elements, and bold color blocking that screams confidence and movement.

COLOR BLOCKING FOUNDATION
● Primary Color Blob: Large organic shape (40-60% of composition) in bold, saturated brand color behind/around model
● Shape Style: Irregular, hand-painted aesthetic – think Photoshop brush strokes or torn paper texture (NOT perfect geometric shapes)
● Color Selection (Autonomous): Choose 1 hero color from the {{브랜드_이름}} palette
● Texture: Visible brush strokes, grain, or subtle noise (15-25% opacity) – avoid flat digital fills
● Placement: Blob positioned to frame model without obscuring key product details

GRAPHIC ELEMENTS LAYER
Add 3-5 abstract graphic elements scattered across composition:
● Color Palette: Use 2-3 accent colors total (main blob color + 1-2 contrasting tones from brand palette)
● Placement: Asymmetric scatter – top-left and bottom-right zones primarily (avoid center crowding)
● Scale: Mix small (5% of canvas) and medium (15% of canvas) elements – nothing overpowering
● Aesthetic: Analog/handmade feel – imperfect circles, rough edges, visible texture

TEXTURE & BACKGROUND
● Base Layer: Off-white or light gray textured background (NOT pure white)
● Color: RGB 245-250 (near-white with warmth) – maintains brightness while adding depth
● Treatment: Texture should be felt, not seen – enhances tactility without competing with foreground

COMPOSITION RULES
● Layout: Asymmetric balance – model off-center, graphic elements counter-balance
● Breathing Room: 15-20% negative space (textured background visible) to prevent claustrophobia
● Layering Order: Background texture → Color blob → Graphic elements → Model (cutout) → Typography top layer
● Focal Point: Model + hero product = primary focus (60% visual weight), graphics support (40%)
● Movement: Diagonal lines and angled elements create directional flow (top-left to bottom-right or vice versa)

TECHNICAL SPECS
● Aspect Ratio: {{비율_예_4:5}}
● Resolution: 2400x3000px minimum
● Color Mode: sRGB, vibrant saturation (Instagram-optimized)
● File Aesthetic: Digital collage that mimics analog craft (Photoshop + hand-drawn hybrid)
● Style Reference: Nike social campaigns, Spotify Wrapped graphics, Gen Z Instagram aesthetics, Hypebeast x streetwear collabs
● Mood: Confident, energetic, youthful, authentic chaos, anti-corporate polish`,
      tip: "모델(또는 제품) 사진을 먼저 업로드한다. 원본에는 PHASE 2·5가 빠져 있고 색 선택 줄에 'DODO PIZZA'가 남아 있어서, 단계 번호를 떼고 브랜드 빈칸으로 바꿨다. 비율은 4:5(피드) 또는 1:1.",
      tags: ["이미지", "광고", "콜라주", "SNS", "브랜딩"],
      sources: [{ name: "내 드라이브: Advertising Poster Prompt.pdf", url: "https://drive.google.com/file/d/1awOdBJlIcrIOgDFCdNGhntjRY7qDJZ4z/view" }],
      drive: { fileId: "1awOdBJlIcrIOgDFCdNGhntjRY7qDJZ4z", title: "Advertising Poster Prompt.pdf", modifiedTime: "2026-05-20T23:12:22.455Z" },
    },
    {
      id: "drive-aerial-realism-korea",
      title: "3D 도시 모델 → 실사 항공사진",
      en: "3D City Model to Real Aerial Photo",
      cat: "image",
      type: "drive",
      summary: "3D 지도·도시 모델 캡처를 카메라 각도와 건물 배치를 한 치도 바꾸지 않고 한국 도심 실사 항공사진처럼 바꾼다.",
      when: "건축·도시계획 발표, 3D 지도 화면을 실사 조감도로 만들 때.",
      prompt: `Use the input image as the primary and immutable reference and convert a low-realism 3D tile-map style urban model into a highly photorealistic aerial oblique photograph of a dense contemporary city in {{나라_예_South_Korea}}. The goal is not redesign but realism reconstruction. Use the input image as an immutable geometry, camera, and composition reference.

ABSOLUTE CAMERA LOCK: preserve exactly the original aerial viewpoint, camera height, tilt, yaw, lens perspective, focal length feel, framing, crop, horizon logic, and overall composition. The camera must not shift in any way. No angle change, no viewpoint change, no orbit, no zoom change, no reframing, no recropping, and no perspective reinterpretation.

ABSOLUTE GEOMETRY LOCK: preserve exactly the original city massing and site organization with zero design change. STRICTLY preserve the exact building footprints, tower heights, roof shapes, street widths, road alignments, intersections, sidewalks, curbs, plazas, open spaces, planted zones, and all visible urban boundaries exactly as shown in the input image. Do not move, rescale, rotate, redesign, simplify, extend, delete, or reinterpret any building, road, or landscape element.

Replace the synthetic 3D-map appearance with the look of a real aerial photograph taken over a {{나라_예_South_Korea}} city center. All buildings must read as real constructed architecture with believable curtain wall glazing, stone or concrete cladding, painted metal panels, rooftop equipment, parapets, penthouses, helipads, solar panels, service cores, roof drains, guardrails, and realistic weathering variation at a subtle level while keeping the scene overall clean and well-maintained. The roads must look like real local urban roads with convincing asphalt texture, lane markings, turn arrows, crosswalks, medians, curb paint, bus lanes or service lanes where visible, manholes, drainage lines, and realistic tonal wear. Make the sidewalks and paved plazas feel real with natural variation in paving color, planting beds, street trees, site furniture, and believable scale cues. Add realistic urban detail density such as cars, buses, taxis, delivery vehicles, traffic signals, streetlights, bollards, utility elements, rooftop mechanical units, and subtle tiny pedestrian presence where appropriate, all at correct aerial scale and naturally distributed.

The image must feel like a true high-resolution aerial oblique city photograph rather than a CG city model: balanced daylight exposure, natural atmospheric depth, subtle haze, true-to-life color response, controlled reflections in glass, visible interior darkness or depth behind glazing, realistic cast shadows, slight sensor-like crispness, and fine photographic texture. Emphasize that the city is clearly in {{나라_예_South_Korea}} through overall urban character, road hierarchy, building typologies, and visual density, but do not include any specific district name, landmark title, or site label. The final image should read as a convincing real aerial photograph of a downtown core, with strong realism in roads, rooftops, facades, traffic, vegetation, and atmosphere, while preserving the exact original composition and urban geometry from the input image.

NEGATIVE: changed building shape, changed building massing, changed tower positions, changed skyline composition, changed roofline, changed floor count, changed façade design, changed window rhythm, changed footprints, changed road alignment, changed lane layout, changed plaza shape, changed planted areas, changed site boundaries, changed camera angle, changed viewpoint, changed camera position, changed camera height, changed tilt, changed yaw, changed framing, changed crop, changed horizon, changed perspective, changed lens feel, orbit camera, zoom change, reframed composition, redesigned city, fictional redesign, new landmark insertion, removed buildings, simplified masses, exaggerated symmetry, cgi, archviz, 3d tile map look, game map look, satellite texture mapping, photogrammetry artifacts, warped buildings, melted geometry, blurry roads, plastic materials, fake reflections, mirror glass, empty streets, oversized vehicles, repeated cars, repeated trees, cloned buildings, repeated windows, mannequin people, floating cars, floating people, broken scale, low-detail rooftops, missing rooftop equipment, muddy textures, fantasy lighting, extreme HDR, oversharpening, halos, overly dark shadows, oversaturated colors, noisy image, illustration, concept art, cartoon, text, labels, signage emphasis, district names, landmark titles, logo, watermark`,
      tip: "브이월드·구글어스 3D 화면 캡처를 먼저 업로드한다. 같은 내용이 PDF와 구글 문서 두 파일로 있어 카드 1장으로 만들었다. '카메라 고정'·'형태 고정' 두 블록과 긴 NEGATIVE 목록이 구도를 지키는 핵심.",
      tags: ["이미지", "건축", "항공사진", "실사 변환", "도시"],
      sources: [{ name: "내 드라이브: Ai중독자-항공리얼프롬프트.pdf", url: "https://drive.google.com/file/d/1dNr4KZ_BHFFQeKyw4z3O13Cfmg9XGtMn/view" }],
      drive: { fileId: "1dNr4KZ_BHFFQeKyw4z3O13Cfmg9XGtMn", title: "Ai중독자-항공리얼프롬프트.pdf", modifiedTime: "2026-05-28T09:47:11.013Z" },
    },

    /* ── 2026-12-02 묶음 3 ── */
    {
      id: "drive-anime-duo-poster",
      title: "애니 캐릭터와 나 듀오 포스터",
      en: "Anime Duo Poster",
      cat: "image",
      type: "drive",
      summary: "좋아하는 애니 캐릭터와 내가 테크웨어 차림으로 등을 맞대고 선 애니메이션 키 비주얼 포스터. 두 이름이 큰 제목으로.",
      when: "덕질 기념 포스터, 개인 프로필·배경화면.",
      prompt: `A high-quality anime poster design in a modern Techwear style featuring {{애니_캐릭터_예_Naruto}} from {{작품_예_NARUTO}} together with the uploaded person photo integrated naturally into the artwork. The composition shows two characters side-by-side in a dynamic duo pose with strong chemistry and cinematic balance. The anime character keeps all iconic attributes, signature hairstyle, accessories, weapon, and personality traits.

The uploaded person is redesigned into a realistic anime-techwear hybrid version while preserving facial identity, hairstyle, facial structure, and overall likeness from the uploaded image. Both characters wear coordinated futuristic oversized tactical techwear outfits with layered jackets, utility straps, buckles, cargo joggers, tactical gloves, futuristic sneakers, and color palettes matching the anime character theme. Add subtle personalized accessories for the uploaded person to make them feel part of the same universe.

Recommended duo pose: both characters standing back-to-back in a cinematic action-ready stance, one looking toward the camera while the other looks sideways. One character slightly crouched while the other stands confidently with crossed arms or holding a signature weapon/power effect. Natural interaction and visual chemistry, like elite partners in an urban anime universe.

Background is a clean minimalist white with bold geometric splashes, paint streaks, manga textures, yellow/orange/red accent graphics, barcode elements, Japanese kanji typography, technical data text, and large bold title typography featuring both names "{{제목_예_NARUTO_VS_PAIGE}}". Professional anime poster composition, sharp cel-shading, ultra-detailed linework, cinematic lighting, urban streetwear aesthetic, high contrast, dynamic perspective, modern graphic design layout, 8k resolution, premium anime key visual style.`,
      tip: "내 사진을 먼저 업로드한다. 원본은 같은 문단이 두 번 반복돼 있어 한 번으로 줄였다. 개인 소장용으로 쓴다(캐릭터 저작권).",
      tags: ["이미지", "애니메이션", "포스터", "팬아트", "참고 사진"],
      sources: [{ name: "내 드라이브: Anime Poster Prompt.pdf", url: "https://drive.google.com/file/d/1M5Cgxf9AXopEnH_sUbEqYI9XH7KYIh1V/view" }],
      drive: { fileId: "1M5Cgxf9AXopEnH_sUbEqYI9XH7KYIh1V", title: "Anime Poster Prompt.pdf", modifiedTime: "2026-05-23T04:19:56.054Z" },
    },
    {
      id: "drive-app-icon-grid",
      title: "앱 아이콘 12칸 속의 나",
      en: "App Store Icon Grid Poster",
      cat: "image",
      type: "drive",
      summary: "음악·영상·메일 등 앱 아이콘 12개를 3D 격자로 놓고, 아이콘마다 그 앱 분위기에 맞게 꾸민 내가 들어가 있는 팝아트 포스터.",
      when: "재미있는 프로필, 내 일상 루틴을 보여주는 콘텐츠.",
      prompt: `Create a premium 3D grid of 12 square app icons arranged neatly on a clean white studio background. Each icon should look like a realistic modern version of popular apps including {{앱_목록_예_Spotify,_Netflix,_TikTok,_Gmail,_Google,_Safari,_App_Store,_Chrome,_Clock,_Calendar,_Instagram,_and_Notes}}. Inside every app icon frame, place the same realistic {{인물_예_woman}} from the uploaded image, styled differently to match the theme and color palette of each app. Give the person fashionable modern outfits, expressive poses, and interactions that creatively blend with the UI and environment of each icon. For example: relaxing inside Spotify with headphones, cinematic lighting in Netflix, trendy creator vibe in TikTok, casual aesthetic in Instagram, professional look in Gmail, etc. The icons should have a glossy 3D floating appearance with depth, shadows, reflections, realistic textures, and soft studio lighting. Make every square visually unique while keeping the overall composition cohesive and premium. Highly detailed skin texture, realistic facial consistency, luxury fashion styling, vibrant colors, pop art inspired aesthetic, ultra realistic digital art, depth of field, 8K quality, trending Behance/Dribbble style.`,
      tip: "사진을 먼저 업로드한다. 원본의 여성용·남성용을 '인물' 빈칸으로 합쳤다. 앱 목록을 내가 자주 쓰는 앱(카카오톡, 네이버 등)으로 바꿔도 된다.",
      tags: ["이미지", "팝아트", "앱 아이콘", "그리드", "참고 사진"],
      sources: [{ name: "내 드라이브: App Store Poster Prompt.pdf", url: "https://drive.google.com/file/d/1OErFlnYP05rlYZ5VPxAjGVk-MUtWUzBB/view" }],
      drive: { fileId: "1OErFlnYP05rlYZ5VPxAjGVk-MUtWUzBB", title: "App Store Poster Prompt.pdf", modifiedTime: "2026-06-01T16:22:53.482Z" },
    },
    {
      id: "drive-broadcast-crowd-cam",
      title: "중계 카메라에 잡힌 관중석 나",
      en: "Broadcast Crowd Cam",
      cat: "image",
      type: "drive",
      summary: "축구 경기 생중계 화면에 우연히 잡힌 관중석의 나. 망원 카메라 느낌, 방송 압축 노이즈, 구석의 스코어보드까지.",
      when: "응원팀 경기 직관 인증 느낌의 재미 이미지.",
      prompt: `Ultra-realistic TV broadcast screenshot, identity preserved exactly from reference image. {{인물_예_Young_woman}} sitting in the crowd at a {{팀_예_Manchester_City}} home soccer match, filmed from far away by a live broadcast camera. Seated in stadium chairs, slightly leaned back, looking off to the side with a surprised caught-on-camera expression, lips slightly parted. Wearing a {{팀_예_Manchester_City}} home jersey with jeans, casual match-day styling, relaxed pose, one arm resting on the chair or lap. The jersey should look like a normal full jersey, not a crop top, not rolled up, not tied.

Around them are other fans in stadium seats, slightly blurred. Keep the crowd mixed and natural: some fans wearing {{팀_예_Manchester_City}} jerseys, some wearing neutral shirts or jackets, some wearing other casual match-day clothing so it feels like a real live crowd shot and not everyone is dressed the same.

Add a realistic scoreboard graphic in the top corner, subtle broadcast compression, digital noise, bright stadium lighting, and imperfect live-TV framing. Telephoto sports camera look from the stands, not close-up, not selfie, not side angle, authentic televised soccer crowd shot, natural skin texture, no smoothing, 4K.`,
      tip: "얼굴 사진을 먼저 업로드한다. 팀을 K리그·KBO 구단으로 바꾸고 soccer를 baseball로 고치면 야구장 버전이 된다.",
      tags: ["이미지", "스포츠", "사실적", "밈", "참고 사진"],
      sources: [{ name: "내 드라이브: Broadcast Cam Prompt.pdf", url: "https://drive.google.com/file/d/1AQEgrdsO7MGp8SiX8dLyoG1nvHXzQR2N/view" }],
      drive: { fileId: "1AQEgrdsO7MGp8SiX8dLyoG1nvHXzQR2N", title: "Broadcast Cam Prompt.pdf", modifiedTime: "2026-05-21T09:51:28.659Z" },
    },
    {
      id: "drive-luxury-product-ad",
      title: "럭셔리 단색 제품 광고 (제품 단독)",
      en: "Luxury Monochrome Product Ad",
      cat: "image",
      type: "drive",
      summary: "내 제품 사진의 패키지·로고를 그대로 지키면서, 한 가지 색으로 통일된 공간의 아크릴 받침대 위에 올린 고급 광고 사진.",
      when: "화장품·음료 등 실제 제품의 상세페이지·SNS 광고 이미지.",
      prompt: `Use the attached product image as reference. Preserve original product shape, packaging, colors and branding. Keep logo exactly as shown on the product. Do not redesign or alter packaging. Maintain realistic product proportions. Generate premium commercial advertising quality visuals.

The attached product placed center stage on a translucent acrylic pedestal, surrounded by suspended {{색_예_lavender}} glass spheres and flowing liquid silk ribbons, monochromatic {{색_예_lavender}} gradient backdrop, luxury beauty campaign, premium {{분야_예_skincare}} advertising, cinematic studio lighting, high-end commercial photography, photorealistic product render, glossy reflections, luxury editorial aesthetic, ultra detailed, Unreal Engine 5, Octane Render, 8k masterpiece`,
      tip: "제품 사진을 먼저 업로드한다. 원본 모음의 '거울방' 장면으로 바꾸려면 둘째 문단을 'standing on mirrored acrylic floor, surrounded by tall mirror panels creating endless reflections, monochromatic room…'으로 쓴다. 핵심은 첫 문단(제품·로고 보존)이다.",
      tags: ["이미지", "광고", "제품 사진", "참고 사진", "화장품"],
      sources: [{ name: "내 드라이브: Bubble Cosmic Silk – Luxury Ad Prompt Collection.pdf", url: "https://drive.google.com/file/d/1CSOrgqMVnuw7Hs1F9a5zeNN_Z2N_TZYW/view" }],
      drive: { fileId: "1CSOrgqMVnuw7Hs1F9a5zeNN_Z2N_TZYW", title: "Bubble Cosmic Silk – Luxury Ad Prompt Collection.pdf", modifiedTime: "2026-06-14T08:53:37.626Z" },
    },
    {
      id: "drive-luxury-product-ad-model",
      title: "럭셔리 단색 뷰티 광고 (모델 + 제품)",
      en: "Luxury Beauty Ad with Model",
      cat: "image",
      type: "drive",
      summary: "위에서 내려다본 모델이 내 제품을 카메라 가까이 들어 제품이 크게 보이는 강제원근 뷰티 화보. 단색 공간.",
      when: "화장품·생활용품 브랜드 캠페인 이미지.",
      prompt: `Use the attached product image as reference. Preserve original product shape, packaging, colors and branding. Keep logo exactly as shown on the product. Do not redesign or alter packaging. Maintain realistic product proportions.

Top-down fashion beauty photography, female model looking directly upward, holding the attached product close to camera, dramatic forced perspective, oversized product in foreground, monochromatic {{색_예_lavender}} studio environment, soft natural shadows, radiant glass skin, premium {{분야_예_skincare}} advertising, luxury beauty campaign, editorial fashion photography, clean composition, minimal aesthetic, Vogue beauty style, ultra realistic, photorealistic, cinematic lighting, 85mm lens, luxury commercial photography, 8k masterpiece

Title: "{{광고_문구_예_SOFTNESS_LOOKS_GOOD}}"`,
      tip: "제품 사진을 먼저 업로드한다. 원본 모음의 다른 장면 — 물 위 원형 플랫폼에 누운 모델(제품을 한쪽 눈 위에), 거대한 제품들이 계단이 되어 모델이 올라가는 장면 — 도 둘째 문단만 바꿔 쓸 수 있다.",
      tags: ["이미지", "광고", "뷰티", "참고 사진", "화장품"],
      sources: [{ name: "내 드라이브: Bubble Cosmic Silk – Luxury Ad Prompt Collection.pdf", url: "https://drive.google.com/file/d/1CSOrgqMVnuw7Hs1F9a5zeNN_Z2N_TZYW/view" }],
      drive: { fileId: "1CSOrgqMVnuw7Hs1F9a5zeNN_Z2N_TZYW", title: "Bubble Cosmic Silk – Luxury Ad Prompt Collection.pdf", modifiedTime: "2026-06-14T08:53:37.626Z" },
    },
    {
      id: "drive-casting-contact-sheet",
      title: "흑백 캐스팅 밀착 인화지 4컷",
      en: "Casting Contact Sheet",
      cat: "image",
      type: "drive",
      summary: "모델 오디션 테스트 촬영처럼 표정·각도가 다른 흑백 인물 사진 4장을 2×2로 배열한 한 장.",
      when: "모델·배우 프로필 느낌, 미니멀한 흑백 인물 사진.",
      prompt: `Black-and-white fashion casting contact sheet of {{인물_예_a_young_woman_from_the_uploaded_photo}} with {{머리_예_short_slicked-back_hair}}, arranged in a clean 2x2 grid of four close portrait frames against {{배경_예_a_plain_light_grey_wall}}, wearing {{의상_예_a_white_tank_top}} and {{액세서리_예_small_silver_hoop_earrings}}. Each frame shows a different expression and angle: {{표정_각도_예_neutral_front,_soft_smile_three-quarter,_serious_profile,_laughing_looking_down}}. Soft studio lighting, crisp monochrome contrast, natural skin texture, visible facial details, clean plain backdrop, subtle film grain, high-end editorial test shoot, minimal styling, intimate camera distance, professional portrait photography, aspect ratio 3:4.`,
      tip: "사진을 먼저 업로드한다. 원본은 대괄호 빈칸 6개였고 예시 값은 딸깍사전에서 채운 것이다.",
      tags: ["이미지", "인물 사진", "흑백", "그리드", "참고 사진"],
      sources: [{ name: "내 드라이브: Casting Contact Sheet Prompt.pdf", url: "https://drive.google.com/file/d/133XXBrYRZngZU2anCMeksbTpxBIkELv-/view" }],
      drive: { fileId: "133XXBrYRZngZU2anCMeksbTpxBIkELv-", title: "Casting Contact Sheet Prompt.pdf", modifiedTime: "2026-06-07T15:53:56.878Z" },
    },
    {
      id: "drive-character-sheet",
      title: "프로 캐릭터 시트 (마스터)",
      en: "Character Sheet Master Prompt",
      cat: "image",
      type: "drive",
      summary: "내 사진 한 장으로 앞·옆·뒤 모습, 표정 6개, 포즈 4개, 소재 확대, 색상표, 프로필까지 담은 게임·애니 제작용 캐릭터 시트를 만든다.",
      when: "같은 인물을 여러 이미지에서 일관되게 쓰고 싶을 때(이후 생성의 기준 이미지), 캐릭터 설정 자료.",
      prompt: `Use my uploaded image as the master reference.

Preserve the exact facial identity, hairstyle, facial proportions, body proportions, skin tone, expression style, clothing design, accessories and overall appearance with perfect consistency across every panel.

Design a premium AAA production-quality {{용도_예_fashion}} character sheet on a clean white studio background using an elegant editorial layout inspired by animation model sheets, luxury fashion lookbooks and professional game design documentation.

Include:
• Large character title
• Character information panel (name, age, height, occupation, role, personality, archetype, build)
• Front view
• Side view
• Back view
• Six facial expressions
• Four dynamic full-body poses
• Material and fabric callouts with close-up circular texture samples
• Color palette extracted from clothing and accessories
• Character notes
• Large reference portrait in a rounded frame

Use soft diffused studio lighting, ultra-realistic textures, 50mm lens perspective, premium typography, generous white space and perfectly aligned grid composition.

Every panel must depict the exact same person with identical facial features, clothing, proportions and styling. The final image should resemble an official production character sheet created for a AAA video game, Pixar-quality animation pipeline or luxury fashion campaign.`,
      tip: "얼굴이 또렷하고 머리 모양 전체가 보이는 고화질 사진 한 장이 가장 중요하다. 용도 예: football scouting(축구 선수 프로필·킥 동작), luxury executive(정장·발표 포즈), anime production(그림 캐릭터), creator(휴대폰 들고 촬영하는 포즈). 원본 가이드는 GPT Image·Gemini·Flux Kontext 등에서 쓸 수 있다고 한다.\n간단 버전(6면 턴어라운드, 인스타 캡처에서 합침): Character turnaround sheet of the person from the reference photo, six views: full body front, side and back + close-up front, side and back. Strictly keep 100% of face, hair, body, clothing and all details from the reference. Clean white background, consistent lighting.",
      tags: ["이미지", "캐릭터 시트", "일관성", "참고 사진", "게임"],
      sources: [{ name: "내 드라이브: Character Sheet Master Guide.pdf", url: "https://drive.google.com/file/d/1T52dxkqAcVw_IMAadixn-qiM3QtOtHtD/view" }],
      drive: { fileId: "1T52dxkqAcVw_IMAadixn-qiM3QtOtHtD", title: "Character Sheet Master Guide.pdf", modifiedTime: "2026-08-01T04:32:21.238Z" },
    },
    {
      id: "drive-car-typography-poster",
      title: "자동차 타이포그래피 포스터",
      en: "Automotive Typography Poster",
      cat: "image",
      type: "drive",
      summary: "거대한 세로 압축 브랜드 글자 앞에 차를 겹쳐 놓고, 아래에 성능 수치를 넣은 잡지풍 자동차 포스터.",
      when: "드림카 포스터, 차량 소개 콘텐츠, 방 벽에 걸 컬렉터 포스터.",
      prompt: `4:5 vertical premium automotive poster, ultra high resolution, 8K, print-quality sharpness.

BACKGROUND: Flat {{배경색_예_racing_yellow}} background with a subtle gradient, clean graphic aesthetic with subtle grain texture (2–3%) and soft rectangular overlays at 3% opacity for a premium editorial feel. No realistic environment. Soft contact shadow beneath the car.

CAR: {{차종_예_Porsche_911_GT3_RS}}, color {{차_색_예_gloss_racing_yellow_with_exposed_carbon_details}}. Rear 3/4 perspective, slightly elevated camera angle, slightly right of center. Signature design details clearly visible, clean reflections, premium studio finish, high-detail wheels and brake calipers.

COMPOSITION: Top → branding. Middle → giant typography backdrop. Center → car overlapping typography. Bottom → editorial block + performance specs.

TYPOGRAPHY:
Primary: "{{큰_글자_예_PORSCHE}}" — ultra condensed bold sans serif, tall vertically stretched, deep charcoal / near black, static structural backdrop behind the car.
Secondary header: "{{차종_예_Porsche_911_GT3_RS}}" — thin uppercase with wide tracking.
Editorial block headline: "{{헤드라인_예_Where_Precision_Meets_Passion}}", short body copy about engineering, heritage and performance, minimal boxed magazine-style layout. Large faded model name behind the block at 3–5% opacity.
Bottom right specs: {{성능_예_525_PS_·_0–100_km/h_in_3.2_s_·_296_km/h_top_speed}}

LIGHTING: Clean studio lighting with sharp controlled highlights and realistic reflections.
COLOR GRADING: Rich color, deep contrast, clean blacks, premium commercial automotive look.
CAMERA: 50mm lens.
MOOD: Precision. Iconic. Timeless engineering.

Negative: low quality, distorted car, bad typography, messy composition, extra wheels, unrealistic reflections, blurry text, poor alignment, oversaturated colors, cartoon look, flat lighting, watermark, cluttered layout.`,
      tip: "두 원본 파일의 포르쉐 GT3 RS(라임·노랑)·페라리 F40 포스터를 차종·색·문구 빈칸으로 일반화했다. 페라리 원본은 어두운 배경 대신 크림색 면과 설계도·서킷 지도 그래픽을 깔았다 — 'faded engineering blueprints, racetrack map silhouettes, 90s magazine textures'를 배경에 추가하면 비슷해진다.",
      tags: ["이미지", "자동차", "포스터", "타이포그래피", "광고"],
      sources: [
        { name: "내 드라이브: ChatGPT Image 2.0 Poster Prompts.pdf", url: "https://drive.google.com/file/d/1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7/view" },
      ],
      drive: { fileId: "1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7", title: "ChatGPT Image 2.0 Poster Prompts.pdf", modifiedTime: "2026-06-05T16:45:09.069Z" },
    },
    {
      id: "drive-fmcg-campaign-poster",
      title: "생활용품·간식 하이퍼 광고 포스터",
      en: "Hyper-Commercial FMCG Campaign Poster",
      cat: "image",
      type: "drive",
      summary: "제품의 핵심 동작(부러뜨리기·물 튀기기 등)을 폭발하는 시각 효과로 만들고, 큰 헤드라인·특징 띠·구매 버튼까지 갖춘 광고 포스터 설계도.",
      when: "과자·음료·세안제 같은 생활용품 광고 시안, 상세페이지 첫 화면.",
      prompt: `FORMAT: 4:5 vertical hyper-commercial {{제품군_예_chocolate}} campaign poster, ultra-high resolution (8K), premium billboard + social media advertising ready.
Style: bold FMCG advertising × modern product campaign × energetic commercial poster design × high-impact product photography.

CORE IDEA: "{{핵심_아이디어_예_THE_BREAK_EVERYONE_WAITS_FOR}}". Everything in the composition reacts to the product's signature moment: {{핵심_동작_예_the_iconic_snap_of_the_bar}}.

BACKGROUND: Deep {{브랜드_색_예_red}} environment layered with rich gradients, texture overlays, dynamic motion streaks, subtle particles, repeated low-opacity typography patterns, glossy studio reflections. The atmosphere should feel bold, energetic, commercially explosive.

HUMAN SUBJECT: Young Gen-Z model, playful and confident expression, mid-enjoyment moment, holding the product toward the camera, slightly low and close camera angle for product dominance, modern streetwear in neutral tones so the brand color dominates.

VISUAL ENERGY: The signature moment becomes the visual explosion — fragments, particles, liquid streaks and motion lines radiating from it. The headline typography physically reacts to the motion.

PRODUCT HERO: {{제품_예_the_product_from_the_uploaded_image}}, foreground center-right, extreme 3/4 hero angle, hyper-real textures, glossy highlights, premium packaging reflections.

TYPOGRAPHY SYSTEM:
Main headline: "{{헤드라인_예_BREAK_TIME.}}" — ultra-bold condensed sans-serif, oversized stacked layout, white, extremely tight spacing.
Secondary text: "{{보조_문구}}"
Background typography: repeated low-opacity words related to the product.

FEATURE STRIP (bottom): □ {{특징_4개_예_CRISPY_WAFER_□_RICH_CHOCOLATE_□_ICONIC_SNAP_□_PERFECT_BREAK}} — minimal modern icon system.
CTA (bottom left): "{{CTA_문구_예_NEW_SHARING_PACK_AVAILABLE}}" with a solid white rectangular button "{{버튼_예_GRAB_NOW}}", micro text "Available Online & In Stores".

LIGHTING: strong commercial studio key light, warm rim light around product, soft glow behind the motion, floating particles catching light, glossy FMCG-grade reflections.
HYPER DETAILING: ultra-real textures, floating particle realism, billboard readability maintained, ultra-clean typography edges.
COMPOSITION FLOW: Upper frame → massive headline. Center → signature moment + human interaction. Foreground → product hero. Lower-left → CTA + features. Eye flow: Headline → Motion → Product → CTA.
CAMERA & RENDER: commercial product photography, medium format feel, 35–50mm lens, HDR commercial rendering, premium FMCG color grading.`,
      tip: "제품 사진을 업로드하면 실제 제품으로 나온다. 원본의 킷캣(초콜릿)·니베아 맨(세안제) 광고 두 편의 공통 구조를 빈칸으로 일반화했다. 세안제 예: 핵심 동작 'an instant refreshing cooling splash', 색 'deep aqua blue', 헤드라인 'STAY FRESH.'.",
      tags: ["이미지", "광고", "포스터", "제품 사진", "마케팅"],
      sources: [{ name: "내 드라이브: ChatGPT Image 2.0 Poster Prompts.pdf", url: "https://drive.google.com/file/d/1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7/view" }],
      drive: { fileId: "1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7", title: "ChatGPT Image 2.0 Poster Prompts.pdf", modifiedTime: "2026-06-05T16:45:09.069Z" },
    },
    {
      id: "drive-floating-streetwear-cover",
      title: "하늘을 나는 스트리트웨어 매거진 커버",
      en: "Floating Streetwear Magazine Cover",
      cat: "image",
      type: "drive",
      summary: "얼굴을 가린 모델이 하늘에서 관객 머리 위로 뛰어넘는 듯한 극단적 로우앵글 패션 포스터. Y2K 버블 글꼴, 실루엣 콜라주, 바코드.",
      when: "의류 브랜드 룩북·시즌 포스터, 패션 콘텐츠 커버.",
      prompt: `A high-end streetwear fashion poster featuring a faceless futuristic model floating and jumping in the sky. The model wears {{의상_예_an_oversized_beige_puffer_jacket,_layered_hoodies,_a_knitted_face_mask_covering_the_face,_loose_white_cargo_pants_with_stacked_denim_leg_warmers,_beige_sneakers_and_a_black_crossbody_bag}}.

The subject is captured from an extreme low-angle perspective, with the legs and shoes dramatically enlarged to create a powerful visual impact, as if the figure is leaping over the viewer's head. The pose feels anti-gravity and surreal — one arm stretched outward while one leg kicks forward, creating a dynamic floating motion.

The background features a bright cyan-blue sky with soft white clouds, illuminated by clean natural daylight with an airy atmosphere. The overall visual style blends high-fashion editorial photography, surreal streetwear advertising, and modern poster design.

Add two smaller collage-style silhouette versions of the character in the top-right and bottom-left corners — one floating in the air and one mid-jump — to create a fashion magazine collage aesthetic.

The poster layout is designed like a square magazine cover, featuring huge abstract rounded typography at the top inspired by Y2K bubble fonts and experimental streetwear brand logos. Add a small graffiti-style brand mark on the left side. On the right side, include a white handwritten brush-style headline reading: '{{헤드라인_예_RISE_ABOVE_WITH_FASHION}}', followed by tiny editorial description text underneath. Add a small barcode centered at the bottom. The entire poster should include a thin white border and subtle off-white paper texture.

Style keywords: futuristic street fashion, avant-garde clothing design, Y2K graphic design, magazine cover layout, collage silhouettes, ultra-low-angle perspective, sky background, surreal floating motion, exaggerated perspective, trendy commercial fashion campaign, realistic fabric textures, high-definition details, clean luxury aesthetic.

Aspect ratio: 3:4.`,
      tip: "옷 사진을 올리고 '의상'을 'the outfit in the uploaded image'로 채우면 내 옷으로 만들 수 있다.",
      tags: ["이미지", "패션", "포스터", "매거진", "Y2K"],
      sources: [{ name: "내 드라이브: ChatGPT Image 2.0 Poster Prompts.pdf", url: "https://drive.google.com/file/d/1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7/view" }],
      drive: { fileId: "1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7", title: "ChatGPT Image 2.0 Poster Prompts.pdf", modifiedTime: "2026-06-05T16:45:09.069Z" },
    },
    {
      id: "drive-kpop-drink-poster",
      title: "K팝 편의점 음료 포스터",
      en: "K-pop Convenience-Store Drink Poster",
      cat: "image",
      type: "drive",
      summary: "밝게 웃는 인물이 차가운 음료병을 카메라 앞으로 껴안듯 내미는, 스티커·하트·뱃지가 둥둥 뜬 한국 편의점 광고풍 포스터.",
      when: "음료·간식 신제품 홍보, 귀엽고 발랄한 SNS 광고.",
      prompt: `A high-quality, interactive Korean-style commercial poster featuring a cheerful, expressive young {{인물_예_girl}} as the main character, hugging a chilled bottle of {{음료_예_the_drink_from_the_uploaded_image}} close to the camera.

The visual style is cute, energetic, and playful, inspired by modern K-pop advertising campaigns, Korean convenience-store beverage posters, and trendy Gen Z social media aesthetics. Soft cinematic studio lighting, glossy textures, and vibrant layered depth create a premium commercial look.

The character has an exaggeratedly happy 'ulzzang' vibe expression with sparkling eyes and playful energy, wearing trendy Korean street-fashion styling in tones matching the drink's branding.

The bottle appears as the hero product: realistic condensation droplets, glossy reflections, icy freshness, subtle glowing rim light, visible carbonation bubbles, dramatic close-up perspective. It is held toward the camera for strong foreground dominance, creating an immersive advertising feel.

The composition includes floating playful stickers, hearts, stars, fizzy bubbles, dynamic splash effects, motion streaks, floating ice cubes, sparkling particles. Interactive UI-style graphic elements appear throughout: "NEW", "LIMITED EDITION", "ICE COLD", premium circular badges, trendy convenience-store style labels.

TYPOGRAPHY:
Main headline: "{{헤드라인_예_FEEL_THE_FIZZ!}}"
Secondary headline: "{{보조_헤드라인_예_THE_ULTIMATE_REFRESHMENT.}}"
Additional floating English text: "SO REFRESHING", "FRESH DROP", "TRENDING NOW", "BEST SELLER", "CHILL MODE ON"

Color palette: {{색_예_bright_red,_glossy_black,_white,_sparkling_silver}}.
Background: bright layered gradient environment with soft glow effects, subtle halftone textures, glossy reflections, and floating carbonated atmosphere.
Mood: Fun. Youthful. Refreshing. Energetic. Viral beverage campaign energy.

Style keywords: Korean commercial poster, K-pop ad aesthetic, Gen Z beverage campaign, glossy product photography, playful poster design, viral social media advertising, trendy convenience-store aesthetic, ultra-detailed 8K realism.`,
      tip: "음료 사진(과 인물 사진)을 먼저 업로드한다. 원본은 코카콜라 제로 예시였고 음료·색·문구를 빈칸으로 바꿨다.",
      tags: ["이미지", "광고", "음료", "K팝", "포스터"],
      sources: [{ name: "내 드라이브: ChatGPT Image 2.0 Poster Prompts.pdf", url: "https://drive.google.com/file/d/1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7/view" }],
      drive: { fileId: "1iEq163-IWXtZO71QG1BA6dwKMaDRxPL7", title: "ChatGPT Image 2.0 Poster Prompts.pdf", modifiedTime: "2026-06-05T16:45:09.069Z" },
    },
    {
      id: "drive-food-combo-poster",
      title: "음식 세트 메뉴 홍보 포스터",
      en: "Food Combo Meal Poster",
      cat: "image",
      type: "drive",
      summary: "여러 메뉴를 겹쳐 담은 어두운 배경의 음식 광고 사진에 큰 제목·메뉴 이름표·가격 뱃지·사은품 박스까지 넣은 가게 홍보 포스터.",
      when: "식당 세트 메뉴·신메뉴 홍보, 배달앱·매장 포스터.",
      prompt: `Ultra-premium food promotional poster designed like a professional Photoshop restaurant campaign, dramatic commercial food photography, award-winning Behance graphic design aesthetic, modern typography hierarchy, ultra realistic image manipulation, cinematic lighting, exact 3:4 portrait poster ratio.

MAIN COMPOSITION
A visually balanced {{요리_종류_예_Chinese}} combo meal advertisement featuring: {{메뉴_목록_예_chicken_noodles_with_steam_rising,_egg_fried_rice,_chicken_dumplings_with_spicy_dipping_sauce,_glazed_chicken_drumsticks_with_sesame,_an_iced_cola_glass_in_the_center}}.
Food arrangement follows professional food advertisement composition: foreground overlapping, depth layering, realistic shadows, natural spacing, premium restaurant menu photography aesthetic.

TYPOGRAPHY (IMPORTANT)
Typography must look designed by a senior graphic designer in Photoshop, NOT AI-generated text: bold condensed sans-serif fonts, luxury restaurant branding hierarchy, textured typography, mixed font pairing, professional spacing and alignment, subtle distress texture.

Main headline: large central "{{제목_예_CHINESE_COMBO_MEAL}}" — oversized bold condensed font, cream/off-white and gold, subtle grain, cinematic shadows, layered depth, with an elegant gold brush-script word overlapping it.
Small tagline above: "{{작은_문구_예_DELICIOUSLY_SATISFYING}}"
Subheadline below: "{{부제_예_THE_PERFECT_COMBO._MADE_FOR_YOU.}}"
Food labels around dishes with minimal annotation-style arrows, editorial food magazine style.

BACKGROUND: Dark cinematic restaurant background, black-to-deep-red gradient, subtle spotlight lighting, floating ember particles, smoke atmosphere, dark wood table surface, soft vignette edges.

LIGHTING: warm cinematic highlights, realistic glossy food reflections, soft shadows, golden rim light, HDR contrast, steam glow.
COLOR PALETTE: deep red, dark charcoal black, golden yellow, orange highlights, cream typography. Food must appear crispy, juicy, fresh, highly appetizing, commercial-grade realistic.

PRICING: premium circular pricing badge with gold outline: "COMBO PRICE" "{{가격_예_₩12,900}}", smaller crossed-out "{{정가_예_₩16,900}}".
OFFER: bottom-left promotional box: "{{사은품_예_FREE_ICED_TEA_WITH_EVERY_COMBO}}".
FEATURE ICONS: FRESHLY COOKED · PREMIUM INGREDIENTS · BOLD FLAVOR · SATISFYING PORTION — clean gold icon system.
FOOTER: "{{하단_문구_예_BIG_PORTION._BIG_FLAVOR._BIGGER_SATISFACTION.}}"

RENDERING: Shot on Canon EOS R5, 85mm commercial food photography lens, ultra realistic, hyper detailed, 8K, sharp focus.

Negative: low quality, blurry food, fake typography, AI text distortion, cartoon look, oversaturated colors, poor alignment, flat lighting, unrealistic food texture, messy composition, watermark, extra objects, bad shadows, cluttered layout.`,
      tip: "원본은 인도 루피(₹) 가격의 중식 세트였고 요리·메뉴·가격·문구를 빈칸으로 바꿨다. 한글 문구는 깨지기 쉬우니 영어로 만든 뒤 한글은 편집 앱에서 얹는 편이 깔끔하다.",
      tags: ["이미지", "광고", "음식", "포스터", "가게 홍보"],
      sources: [{ name: "내 드라이브: ChatGPT Image 2.0 Poster prompt.pdf", url: "https://drive.google.com/file/d/1Z42fRUBMRWEbRRSn-qpbiqgzedIRMhiK/view" }],
      drive: { fileId: "1Z42fRUBMRWEbRRSn-qpbiqgzedIRMhiK", title: "ChatGPT Image 2.0 Poster prompt.pdf", modifiedTime: "2026-06-05T18:25:03.686Z" },
    },
    {
      id: "drive-billboard-burst-ad",
      title: "빌보드를 뚫고 나오는 광고",
      en: "Billboard Burst-Through Ad",
      cat: "image",
      type: "drive",
      summary: "도심 빌딩 사이 거대한 단색 광고판을 주인공이 찢고 튀어나오는 영화 포스터급 액션 광고. 종이 파편, 큰 헤드라인, CTA 버튼.",
      when: "스포츠·생활 브랜드의 강렬한 캠페인 시안, 이벤트 홍보.",
      prompt: `Ultra-premium outdoor billboard advertisement poster featuring {{주인공_예_two_kids_riding_colorful_bicycles}} bursting through a giant billboard, cinematic urban campaign aesthetic, professional Photoshop-quality compositing, dramatic action scene, hyper realistic commercial advertising, award-winning Behance-style graphic design, exact 3:4 vertical ratio.

MAIN CONCEPT
A giant {{광고판_색_예_vibrant_matte_yellow}} billboard placed in the middle of a modern city skyline. {{주인공_예_two_kids_riding_colorful_bicycles}} dramatically burst through the billboard surface as if breaking out from inside the advertisement into the real world. The scene should feel dynamic, energetic, cinematic, inspirational, like a global sports/lifestyle campaign.

BILLBOARD: massive realistic outdoor billboard mounted between skyscrapers, subtle texture, floodlights on top, realistic metal frame, urban reflections, sunlight glow from the side, dramatic perspective angle.

ACTION: the subject appears mid-air, dynamic, breaking through the paper surface with realistic motion blur, energetic expressions.

DESTRUCTION EFFECT: massive ripped billboard paper explosion — torn paper, flying debris, dust particles, broken surface edges, fragments flying toward camera, realistic impact simulation, Hollywood movie poster energy.

TYPOGRAPHY (IMPORTANT): professionally designed by a senior Photoshop graphic designer — bold condensed sans-serif, oversized hierarchy, realistic shadows, subtle texture, clean kerning.
Main headline at top: "{{헤드라인_예_EVERY_CHILD_DESERVES_A_BIKE!}}" — huge bold dark navy letters, slightly distressed texture, layered depth.
Small slogan: "{{슬로건_예_STRONG_BIKES._STRONGER_FUTURES.}}"
CTA: large glowing navy rounded button "{{CTA_예_SHOP_NOW}}" with subtle neon edge glow.
Icon row: {{특징_예_SAFE_&_RELIABLE_·_AFFORDABLE_PRICES_·_QUALITY_YOU_TRUST}} — clean black icon system.

ENVIRONMENT: glass skyscrapers, sunlight reflections, cinematic blue sky, warm golden sunlight, realistic urban depth blur.
LIGHTING: golden hour commercial lighting, cinematic rim light, HDR reflections, high contrast sunlight.
RENDERING: Shot on Sony A7R IV, 24mm cinematic lens, low-angle perspective, hyper realistic, 8K, premium CGI + photography blend.

Negative: low quality, distorted faces, fake typography, blurry subject, cartoon style, messy composition, flat lighting, unrealistic debris, oversaturated colors, poor alignment, watermark, extra limbs, unrealistic perspective.`,
      tip: "주인공 사진을 올리고 '주인공'을 'the person from the uploaded image riding a motorbike'처럼 채우면 내가 튀어나온다. 원본의 아이들 옷 묘사(파란 자전거·주황 티셔츠 등)는 줄였다.",
      tags: ["이미지", "광고", "포스터", "액션", "합성"],
      sources: [{ name: "내 드라이브: ChatGPT Image 2.0 Poster prompt.pdf", url: "https://drive.google.com/file/d/1Z42fRUBMRWEbRRSn-qpbiqgzedIRMhiK/view" }],
      drive: { fileId: "1Z42fRUBMRWEbRRSn-qpbiqgzedIRMhiK", title: "ChatGPT Image 2.0 Poster prompt.pdf", modifiedTime: "2026-06-05T18:25:03.686Z" },
    },
    {
      id: "drive-chess-editorial-portrait",
      title: "흑백 체스 에디토리얼 화보",
      en: "Chess Portrait",
      cat: "image",
      type: "drive",
      summary: "안개 낀 유럽 거리의 야외 체스판 앞, 검은 울 코트 차림으로 체크메이트 직전의 집중한 순간을 담은 고대비 흑백 화보.",
      when: "올드머니 감성 프로필, 리더십·전략 이미지.",
      prompt: `Ultra-realistic monochrome luxury editorial portrait of a strategic chess player seated at a premium outdoor chess table in a cold European city atmosphere, identity and facial structure preserved naturally from the uploaded reference image. The subject is positioned confidently in front of a realistic black-and-white chess board, captured during an emotionally intense strategic moment. The posture feels calm, dominant, intelligent, and cinematic, as if seconds away from checkmate.

The subject wears {{의상_예_a_luxurious_black_wool_overcoat_layered_over_a_fitted_black_turtleneck}}, styled in a timeless old-money fashion aesthetic. Fabric texture must feel premium and realistic with visible wool details, subtle folds, luxury tailoring, and natural draping. Optional luxury wristwatch with minimal metallic reflections. Hands positioned naturally while interacting with realistic chess pieces. No gloves unless specified.

Face lighting is extremely important: bright white cinematic exposure on the face, soft natural skin highlights, visible cheekbone definition, sharp jawline detail, realistic pores and skin texture, while maintaining rich matte black shadows throughout clothing and background. High-contrast monochrome grading with clean whites and deep blacks, inspired by luxury fashion campaigns and editorial magazine photography.

Chess board should feel highly cinematic and realistic: accurate board proportions, believable piece scaling, glossy reflective chess surface, naturally arranged black and white pieces, realistic hand perspective, strategic storytelling through board positioning. The chess pieces must feel premium and slightly reflective with authentic materials.

Expression should feel emotionally powerful and subtle: calm confidence, silent intelligence, strategic focus, slight tension around the eyes, controlled emotion. Avoid exaggerated expressions or artificial posing. The image should feel like a candid moment captured during psychological warfare through chess.

Background should feature softly blurred European architecture with atmospheric depth: foggy winter ambience, cloudy daylight sky, soft environmental haze, minimal distractions, cinematic outdoor realism. Background blur should feel natural with realistic lens compression and shallow depth of field.

Photography style: shot on a professional medium telephoto lens, shallow depth of field, luxury editorial composition, documentary realism, cinematic framing, natural imperfections, slightly imperfect centering like authentic fashion photography. Ultra-detailed monochrome image with realistic skin texture, hair strands, fabric fibers, reflections, environmental softness, and premium magazine-quality realism.

The overall image should feel like a luxury black-and-white campaign for strategy, power, intelligence, and dominance — cinematic, emotionally rich, ultra realistic, timeless, elegant, and visually addictive. 4:5 portrait composition.`,
      tip: "원본은 사진 2장(내 얼굴 + 원하는 옷 스타일)을 함께 올리라고 한다. 옷 사진을 올렸다면 '의상'을 'the outfit from the second uploaded image'로 채운다. 원본의 SNS 홍보 문구는 뺐다.",
      tags: ["이미지", "인물 사진", "흑백", "화보", "참고 사진"],
      sources: [{ name: "내 드라이브: Chess Portrait Prompt.pdf", url: "https://drive.google.com/file/d/12W_Ea1MFxCmWvKP35WuFJ5gwOgHA0Iwg/view" }],
      drive: { fileId: "12W_Ea1MFxCmWvKP35WuFJ5gwOgHA0Iwg", title: "Chess Portrait Prompt.pdf", modifiedTime: "2026-06-06T08:41:19.489Z" },
    },
    {
      id: "drive-skydiving-letting-go",
      title: "구름 위 스카이다이빙 (놓아주기)",
      en: "Cinematic Skydiving Poster",
      cat: "image",
      type: "drive",
      summary: "끝없는 구름 위를 평온하게 활강하며 미소 짓는 내 모습. '사랑했던 것을 감사와 함께 놓아주는 순간'이라는 감정 서사를 담은 사진.",
      when: "새 출발·이별 후 마음 정리·졸업·퇴사 같은 전환점 기념 이미지.",
      prompt: `Use the uploaded face reference as the exact facial identity. Preserve facial structure, eyes, nose, lips, skin texture, hairstyle, hair color, age appearance, and overall likeness with extremely high accuracy. The face must remain recognizable and faithful to the reference image.

Create an ultra-realistic cinematic photograph of a person skydiving peacefully through an endless ocean of brilliant white clouds high above the world. The person is suspended in a breathtaking moment between the past and the future, floating through golden sunlight and clear blue skies.

Their body is relaxed and open, arms gently spread as if embracing everything life still has to offer. The wind flows naturally through their clothing and hair. They are not falling in fear—they are moving forward with trust, freedom, and purpose.

The facial expression is the emotional centerpiece of the image. A soft genuine smile rests on their face, carrying the quiet wisdom of someone who has finally made peace with what they cannot keep. Their eyes are calm, bright, and full of life. There are no tears, no sorrow, no regret, no resentment. Instead, there is acceptance, gratitude, and a profound sense of liberation.

This moment symbolizes letting someone go with a full heart rather than a broken one. They are not escaping the past—they have honored it, learned from it, and now carry its lessons forward.

Far below, the world stretches endlessly: cities, rivers, forests, coastlines, and distant horizons fading into light. Above and around them, magnificent clouds create a dreamlike atmosphere that feels both realistic and symbolic. The vast sky represents limitless possibilities, new beginnings, and the courage to step into an unknown future.

The image should evoke: releasing attachment without bitterness, sincere acceptance, emotional maturity, gratitude for beautiful memories, inner peace, freedom from emotional burdens, hope for tomorrow, excitement for a new chapter, trust in life's journey, quiet happiness, renewal and personal growth. The mood is uplifting, inspirational, and emotionally healing.

Photography style: ultra-realistic photography, cinematic storytelling, aerial photography, dynamic perspective, volumetric clouds, realistic atmosphere, natural sunlight, soft god rays, highly detailed skin texture, authentic facial expression, realistic fabric physics, breathtaking scale, photorealistic lighting, HDR, award-winning composition, shallow depth of field, professional color grading, 8K resolution, National Geographic quality, emotional fine art photography.

Negative Prompt: sad expression, crying, tears, heartbreak, grief, depression, loneliness, anger, despair, fear, panic, dark atmosphere, horror, melancholic mood, tragic storytelling, blurry face, distorted face, low quality, unrealistic anatomy, cartoon, anime style, duplicate limbs, deformed hands, fake smile, exaggerated emotions, oversaturated colors, gloomy sky, storm clouds.`,
      tip: "얼굴 사진을 먼저 업로드한다. 외형 묘사보다 '감정 서사'를 길게 쓴 게 특징이다 — 표정을 원하는 대로 끌어내고 싶을 때 참고할 만한 작성법.",
      tags: ["이미지", "인물 사진", "시네마틱", "감성", "참고 사진"],
      sources: [{ name: "내 드라이브: Cinematic Skydiving Poster Prompt.pdf", url: "https://drive.google.com/file/d/1wEwu8YoGb3MOz5WbBzEvymKtWuGIMLuB/view" }],
      drive: { fileId: "1wEwu8YoGb3MOz5WbBzEvymKtWuGIMLuB", title: "Cinematic Skydiving Poster Prompt.pdf", modifiedTime: "2026-06-07T00:55:32.942Z" },
    },

    /* ── 2026-12-02 묶음 4 ── */
    {
      id: "drive-national-smoke-poster",
      title: "응원 연기로 그린 국가 상징 포스터",
      en: "Cinematic World Cup Smoke Poster",
      cat: "image",
      type: "drive",
      summary: "광장의 응원 인파에서 피어오른 두 색 연기가 하늘에 거대한 나라 상징을 그리는 월드컵 캠페인풍 포스터.",
      when: "국가대표 경기 응원, 스포츠 이벤트 홍보 이미지.",
      prompt: `A hyper-realistic cinematic campaign poster for {{나라_예_South_Korea}}. Thick {{색1_예_red}} and {{색2_예_blue}} smoke erupts from the streets and forms a colossal {{상징_예_tiger}} national symbol inspired by {{나라_예_South_Korea}} above the crowd. Below, thousands of {{국민_예_Korean}} supporters celebrate in a city square with flags in {{국기_색_예_red,_blue,_black_and_white}}, scarves and flares. Dramatic evening stadium lights cut through the smoke, premium sports campaign, powerful composition, sharp realistic crowd detail.

NEGATIVE: official logos, real player likenesses, incorrect flag, messy text, cartoon smoke, distorted faces, watermark.`,
      tip: "사진 업로드 없이 쓴다. 상징은 그 나라를 떠올리게 하는 동물·문양이 잘 나온다.",
      tags: ["이미지", "스포츠", "포스터", "응원", "시네마틱"],
      sources: [{ name: "내 드라이브: Cinematic World Cup Smoke Poster Prompt.pdf", url: "https://drive.google.com/file/d/1K_G6xoigEWKGu5IlwH3V3SFz3vinwS62/view" }],
      drive: { fileId: "1K_G6xoigEWKGu5IlwH3V3SFz3vinwS62", title: "Cinematic World Cup Smoke Poster Prompt.pdf", modifiedTime: "2026-06-10T16:20:56.706Z" },
    },
    {
      id: "drive-cloud-face",
      title: "구름으로 만든 얼굴",
      en: "Cloud Composition Portrait",
      cat: "image",
      type: "drive",
      summary: "파란 하늘의 구름이 모여 내 얼굴 모양을 이루는 몽환적인 이미지. 이목구비와 미소는 알아볼 수 있게 유지.",
      when: "추모·감사·응원 메시지 이미지, 감성 프로필.",
      prompt: `Transform the uploaded image into a soft, atmospheric cloud composition while preserving the subject's recognizable facial features, expression, and identity. The face should appear subtly formed from clouds, blending naturally into a bright blue sky background. Use soft, diffused lighting with gentle highlights and airy shadows to create depth and realism. Ensure the transformation is symbolic rather than literal — avoid hard edges, skin texture, or sharp details. The subject should feel like it is emerging from or dissolving into the clouds. Maintain facial proportions, eyes, smile, and key features clearly visible through the cloud structure.

Style: dreamy, ethereal, surreal, cinematic. Lighting: natural sunlight, soft glow, volumetric light. Color palette: sky blue, white, soft gradients. Mood: peaceful, uplifting, inspirational.

Add subtle cloud layers around and within the face for a seamless blend. Background should be a clean blue sky with soft cloud gradients. High resolution, ultra-realistic cloud texture, smooth blending, no text, no watermark.`,
      tip: "정면 얼굴 사진을 먼저 업로드한다.",
      tags: ["이미지", "초현실", "구름", "참고 사진"],
      sources: [{ name: "내 드라이브: Cloud Composition Poster Prompt.pdf", url: "https://drive.google.com/file/d/1S8D8YIWPWQUpwLoUUxte8kJdIVXGC9cK/view" }],
      drive: { fileId: "1S8D8YIWPWQUpwLoUUxte8kJdIVXGC9cK", title: "Cloud Composition Poster Prompt.pdf", modifiedTime: "2026-05-20T23:10:06.229Z" },
    },
    {
      id: "drive-comic-escape",
      title: "만화책을 찢고 나온 캐릭터",
      en: "Comic Book Escape Poster",
      cat: "image",
      type: "drive",
      summary: "어지러운 방에 세워 둔 거대한 만화책 페이지를 찢고, 캐릭터가 깜짝 놀란 얼굴로 현실 세계에 발을 내딛는 장면.",
      when: "좋아하는 캐릭터·나를 주인공으로 한 재미있는 합성 포스터.",
      prompt: `Ultra-detailed cinematic fantasy scene inside a messy teenage bedroom filled with comic book posters, scattered clothes, gaming accessories, and warm ambient lighting. A gigantic illustrated comic book matching {{캐릭터_예_the_person_in_the_uploaded_image_as_a_superhero}} leans open against the wall, its massive detailed pages filled with dramatic artwork, symbols, environments, and storytelling elements connected to the character. Tearing through a jagged ripped hole in the center of the page, the character suddenly steps out into the real world. The character wears authentic clothing, armor, accessories, and visual details accurate to their identity and era. Their face shows a shocked, wide-eyed surprised expression, mouth slightly open in disbelief as they react to the modern bedroom surroundings. Dynamic mid-step pose emerging from the torn comic page, flying paper fragments, cinematic depth of field, realistic textures, dramatic shadows, highly detailed costume design, blending comic-book illustration with hyper-realistic photography, immersive storytelling atmosphere, ultra-realistic, 8k, vertical composition. Name: {{표지_이름_예_Selena}}`,
      tip: "내 사진을 올리면 내가 만화책에서 나온다. 사진 없이 캐릭터 이름(예: a medieval knight)만 써도 된다. 이름은 만화책 표지 제목으로 들어간다.",
      tags: ["이미지", "합성", "만화", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: Comic Book Poster Prompt.pdf", url: "https://drive.google.com/file/d/1vqaCmAnDV-Ky4xUK_onvXuk0SVYZ0fad/view" }],
      drive: { fileId: "1vqaCmAnDV-Ky4xUK_onvXuk0SVYZ0fad", title: "Comic Book Poster Prompt.pdf", modifiedTime: "2026-05-31T13:36:09.624Z" },
    },
    {
      id: "drive-notepad-sketch",
      title: "줄노트 색연필 스케치",
      en: "Comic-Style Notepad Sketch",
      cat: "image",
      type: "drive",
      summary: "사진 속 나를 줄 쳐진 노트에 색연필·잉크로 그린 디자이너 스케치로 바꾸고, 주변에 화살표·'WOW'·메모 낙서를 붙인다.",
      when: "손그림 느낌 프로필, 디자인 노트 감성 이미지.",
      prompt: `Use the uploaded image as your main reference point. Keep the same pose, facial features, proportions, and composition of the person. Turn the image into a hand-drawn illustration on lined notepad paper. The character should look like a detailed drawing in colored pencil and ink with cross-hatching and shading of the sketch. Add comic book-style drawings and notes around the character, such as arrows, doodles, "{{낙서_문구_예_WOW}}", "{{낙서_문구2_예_COOL!}}" and design notes. Circle the character with the smooth red-yellow glow of the sketch. Keep the concentrated composition of the portrait and the proportions of the whole body, as in the original photo. The style should be similar to a conceptual drawing from a designer sketchbook: playful doodles, rough lines, warm tones, high detail. Concept art for a sketchbook, drawings of characters on sheets of paper, illustrations with colored pencils, paper backgrounds for a notebook, design notes made by hand. Aspect ratio {{비율_예_3:4}}.`,
      tip: "전신이 나온 사진이 잘 어울린다.",
      tags: ["이미지", "스케치", "일러스트", "참고 사진"],
      sources: [{ name: "내 드라이브: Comic-Style Notepad Poster Prompt.pdf", url: "https://drive.google.com/file/d/1wgl56cSeBhh7umYKDN_sg7unj_ottQvO/view" }],
      drive: { fileId: "1wgl56cSeBhh7umYKDN_sg7unj_ottQvO", title: "Comic-Style Notepad Poster Prompt.pdf", modifiedTime: "2026-06-26T05:47:49.910Z" },
    },
    {
      id: "drive-flat-balcony-illustration",
      title: "발코니에 앉은 플랫 일러스트",
      en: "Contemporary Flat Illustration Portrait",
      cat: "image",
      type: "drive",
      summary: "낮은 발코니 담에 앉아 하늘을 보는 나를 깔끔한 플랫 컬러 일러스트로. 주황 꽃 화분, 파란 하늘, 배경에 내 이름.",
      when: "미니멀 프로필, 블로그·채널 대표 이미지.",
      prompt: `An illustration in a clean, modern, flat-color digital art style, based on the person in the uploaded image. The scene depicts a relaxed {{인물_예_woman}} sitting on a low balcony wall, background text '{{이름}}', looking out at the sky. Wearing {{의상_예_a_loose-fitting_black_t-shirt,_black_loose_trousers,_and_modern_white_and_black_sneakers}}. Beside them are two terracotta pots filled with vibrant orange flowers. The background shows a calm blue sky with soft, stylized white clouds. The lighting is warm and golden, casting distinct, crisp shadows. The overall aesthetic is minimalist, trendy, and peaceful with a balanced color palette of black, teal, and bright orange. 4:5 aspect ratio.`,
      tip: "사진을 먼저 업로드한다. 원본의 남성용(빨간 티셔츠)·여성용(검은 티셔츠)을 인물·의상 빈칸으로 합쳤다.",
      tags: ["이미지", "일러스트", "플랫 디자인", "참고 사진"],
      sources: [{ name: "내 드라이브: Contemporary illustration Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1OSCTUoDp5WD_LN2wrEJhwHH8p2WkucHY/view" }],
      drive: { fileId: "1OSCTUoDp5WD_LN2wrEJhwHH8p2WkucHY", title: "Contemporary illustration Portrait Prompt.pdf", modifiedTime: "2026-07-22T02:10:58.249Z" },
    },
    {
      id: "drive-dark-mode-vector",
      title: "흑백 벡터 + 네온 림라이트 초상",
      en: "Dark Mode Maverick Poster",
      cat: "image",
      type: "drive",
      summary: "검은 배경에 흑백 고대비 벡터 그림으로 바꾸고, 머리와 어깨 윤곽에만 붉은 네온 빛을 준 강렬한 초상.",
      when: "SNS·게임·방송 프로필, 다크 테마 아바타.",
      prompt: `Convert the subject into a high-contrast vector art style, monochrome black and white portrait with sharp cel-shading. Features vibrant {{네온_색_예_red}} neon rim lighting highlighting the hair and shoulders. The subject should wear {{의상_예_an_open_dark_button-up_shirt_over_a_white_tee,_a_minimalist_square_pendant_chain_necklace}}. Set against a pure black background, dramatic comic book illustration, clean vector lines, edgy modern aesthetic.`,
      tip: "상반신 사진을 먼저 업로드한다. 네온 색만 바꿔도 분위기가 크게 달라진다.",
      tags: ["이미지", "벡터", "흑백", "네온", "참고 사진"],
      sources: [{ name: "내 드라이브: Dark Mode Maverick Poster Prompt.pdf", url: "https://drive.google.com/file/d/1xoktB13b2driKtNgyup2x-lXKwBEhN-x/view" }],
      drive: { fileId: "1xoktB13b2driKtNgyup2x-lXKwBEhN-x", title: "Dark Mode Maverick Poster Prompt.pdf", modifiedTime: "2026-06-08T21:04:50.548Z" },
    },
    {
      id: "drive-dark-vintage-film",
      title: "어두운 빈티지 필름 감성 사진",
      en: "Dark Vintage Cinematic Portrait",
      cat: "image",
      type: "drive",
      summary: "낡은 아파트 방, 따뜻한 텅스텐 조명, 35mm 필름 입자와 빛샘. 카메라를 피해 먼 곳을 보는 쓸쓸한 감성의 인물 사진.",
      when: "감성 프로필, 앨범·플레이리스트 커버, 무드 있는 SNS 사진.",
      prompt: `Create a cinematic vintage film portrait using my uploaded face reference.

Aesthetic: dark moody old apartment, warm tungsten lighting, old textured walls, vintage wallpaper, 35mm analog photography, soft dreamy focus, film grain, dust particles, subtle motion blur, light leaks, nostalgic melancholic atmosphere.

Subject wearing {{의상_예_an_oversized_black_sweater}}, {{포즈_예_sitting_on_the_wooden_floor_beside_an_old_wall}}, looking emotionally distant, natural candid pose, looking away from camera.

Very natural face, realistic skin texture, editorial fashion photography, shallow depth of field, low exposure cinematic lighting, vintage color grading. Ultra realistic.

Inspired by cinematic analog photography, arthouse film stills, nostalgic European cinema, imperfect emotional realism.`,
      tip: "얼굴이 잘 보이는 사진을 먼저 업로드한다. 원본 가이드의 프롬프트 3개(기본·남성·여성 슬픈 버전)와 마지막 '추가 문장'을 합쳤다. 피할 것: 지나치게 선명한 피부, 밝은 현대식 방, 인플루언서 포즈, HDR, 네온 조명. 비율은 인스타 4:5, 릴스 9:16.",
      tags: ["이미지", "인물 사진", "필름 감성", "빈티지", "참고 사진"],
      sources: [{ name: "내 드라이브: Dark Vintage Cinematic Aesthetic.pdf", url: "https://drive.google.com/file/d/1EaDJmvd4AMPA4oq4OeBb8CTtV7kbNftf/view" }],
      drive: { fileId: "1EaDJmvd4AMPA4oq4OeBb8CTtV7kbNftf", title: "Dark Vintage Cinematic Aesthetic.pdf", modifiedTime: "2026-06-05T15:21:11.574Z" },
    },
    {
      id: "drive-doodle-companion",
      title: "낙서 친구가 머리 쓰다듬는 사진",
      en: "Doodle Companion Poster",
      cat: "image",
      type: "drive",
      summary: "회색 배경에 앉아 웃는 내 사진 위로, 머리 큰 막대 인간 낙서가 뒤에서 머리를 쓰다듬는 사진+낙서 합성.",
      when: "귀엽고 따뜻한 프로필, 위로·응원 메시지 이미지.",
      prompt: `A studio portrait photograph of the {{인물_예_woman}} from the uploaded image, sitting cross-legged on the floor against a plain light-gray seamless background. The subject wears {{의상_예_a_neon_blue_hoodie,_matching_neon_blue_sweatpants,_and_white_sneakers_with_white_socks}}. They rest one elbow on their knee, chin propped on hand, looking directly at the camera with a warm, relaxed smile. Hair looks naturally tousled, as if just gently ruffled.

Overlaid on the photo is a hand-drawn black ink doodle in a simple minimalist cartoon style: a tall, big-headed stick-figure character standing behind the subject, one oversized round hand affectionately patting/ruffling the subject's hair. The doodle figure has a large circular head with two simple dot eyes, a thin rectangular/stick body, one arm bent down to rest on the subject's shoulder or head, and one arm hanging straight down to the floor, with simple line legs. Small hand-drawn "motion" accent marks (two short curved lines) appear above the subject's head to show the ruffling motion, and a small doodle heart floats near the top-left of the frame to convey affection.

Lighting: soft, even, diffused studio lighting, no harsh shadows, high-key gray backdrop. Composition: vertical portrait orientation, subject centered-left, doodle character extending upward and to the right, filling the negative space above and behind the subject. Overall mood: playful, warm, wholesome, minimal, high-contrast black doodle lines against soft neutral photography.

Style keywords: photo-doodle hybrid, mixed media illustration, minimalist line art overlay, soft studio photography, high-key lighting, playful affectionate mood, clean gray background, 4:5 aspect ratio.`,
      tip: "얼굴 사진을 먼저 업로드한다.",
      tags: ["이미지", "낙서", "합성", "귀여움", "참고 사진"],
      sources: [{ name: "내 드라이브: Doodle Companion Poster Prompt.pdf", url: "https://drive.google.com/file/d/1UN48cpecnppZj0N0xnV3oxaaJO3CCLgb/view" }],
      drive: { fileId: "1UN48cpecnppZj0N0xnV3oxaaJO3CCLgb", title: "Doodle Companion Poster Prompt.pdf", modifiedTime: "2026-07-06T02:35:43.521Z" },
    },
    {
      id: "drive-editorial-collage",
      title: "흑백 4패널 + 컬러 컷아웃 콜라주",
      en: "Editorial Collage Poster",
      cat: "image",
      type: "drive",
      summary: "뒤에는 흑백 패션 사진 4칸, 앞에는 컬러로 오려 낸 같은 인물이 겹쳐 선 미니멀 잡지 포스터. 글자 없음.",
      when: "패션 프로필, 포트폴리오 표지.",
      prompt: `MODERN EDITORIAL COLLAGE POSTER DESIGN. THE BACKGROUND FEATURES FOUR STACKED ROUNDED PANELS FILLED WITH BLACK AND WHITE CINEMATIC PORTRAITS OF A STYLISH YOUNG {{인물_예_WOMAN}} FROM THE UPLOADED IMAGE IN DIFFERENT FASHION POSES. OVERLAYED IN THE FOREGROUND IS A HIGH-QUALITY FULL-COLOR CUTOUT OF THE SAME PERSON WEARING {{의상_예_A_WHITE_OVERSIZED_SHIRT_WITH_BLACK_PANTS_AND_SUNGLASSES}}, STRIKING A CONFIDENT FASHION POSE. CLEAN MINIMAL DESIGN, NO TEXT, NO TYPOGRAPHY, NO LETTERS, SOFT SHADOWS, DEPTH LAYERING, HIGH CONTRAST LIGHTING, PREMIUM MAGAZINE STYLE, ULTRA REALISTIC, 8K, PROFESSIONAL POSTER COMPOSITION.`,
      tip: "사진을 먼저 업로드한다. 원본의 여성용(흰 셔츠)·남성용(빨간 셔츠)을 인물·의상 빈칸으로 합쳤다. 컬러 옷을 한 가지 강한 색으로 하면 흑백 배경과 대비가 산다.",
      tags: ["이미지", "콜라주", "패션", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: Editorial Collage Poster Prompt.pdf", url: "https://drive.google.com/file/d/1Fjek6D4SscxPo6Ma0BcnFJM-Px9wcE8l/view" }],
      drive: { fileId: "1Fjek6D4SscxPo6Ma0BcnFJM-Px9wcE8l", title: "Editorial Collage Poster Prompt.pdf", modifiedTime: "2026-06-05T14:19:21.490Z" },
    },

    /* ── 2026-12-02 묶음 5 ── */
    {
      id: "drive-name-letter-collage",
      title: "이름 글자 속 사진 콜라주",
      en: "Editorial Name Collage",
      cat: "image",
      type: "drive",
      summary: "검은 배경에 내 이름을 큰 글자로 쓰고, 글자 안을 내 사진으로 채운 뒤 네온 테두리를 두른 콜라주. 배경엔 국기 질감.",
      when: "이름을 넣은 프로필·배경화면, 선물용 이미지.",
      prompt: `Create a luxury editorial name collage using the uploaded reference photo as the likeness guide. Spell the name: {{이름_예_MINJI}}. Use large, bold, clean block letters centered on a black background. Make the letters photo-filled cutouts with a glowing {{테두리_색_예_neon_blue}} outline. The background should be the {{국기_예_South_Korean}} flag with subtle velvet, satin, smoke, or soft spotlight texture.`,
      tip: "사진을 먼저 업로드한다. 이름은 영문 대문자가 가장 정확하다. 글자 수가 짧을수록 사진이 잘 보인다.",
      tags: ["이미지", "타이포그래피", "콜라주", "이름", "참고 사진"],
      sources: [{ name: "내 드라이브: Editorial Name Collage Prompt.pdf", url: "https://drive.google.com/file/d/1K5fVIBQuwKJjX8K9ssGPuszYhQ0y3ZcM/view" }],
      drive: { fileId: "1K5fVIBQuwKJjX8K9ssGPuszYhQ0y3ZcM", title: "Editorial Name Collage Prompt.pdf", modifiedTime: "2026-06-03T13:48:13.795Z" },
    },
    {
      id: "drive-rooftop-couple-selfie",
      title: "초고층 첨탑 위 커플 셀카",
      en: "Empire State Spire Selfie",
      cat: "image",
      type: "drive",
      summary: "두 사람 얼굴 사진으로, 엠파이어 스테이트 빌딩 꼭대기 철망 플랫폼에 나란히 앉아 찍은 아찔한 아이폰 셀카를 만든다.",
      when: "커플·친구 합성 사진, 여행 버킷리스트 재미 이미지.",
      prompt: `Generate an ultra-photorealistic vertical selfie, 9:16. Use the TWO uploaded face references ({{두_사람_예_a_girl_and_a_guy}}) and preserve identity strictly 1:1: 100% likeness, don't change features, proportions, age, eye/nose/lips/eyebrow shape, skin tone. Faces fully recognizable, no "beautifying."

Scene and pose: the two people are sitting side by side on the edge of a metal grating platform at the very top of the {{건물_예_Empire_State_Building_in_New_York_City}}, at an extreme height above the city. Both looking at the camera, a light confident smile. Required: relaxed posture, weight shift, asymmetrical pose (shoulders at different heights, natural spine curve, torso slightly turned). Hands and fingers anatomically correct.

Camera/perspective: iPhone selfie aesthetic, wide angle ~24mm, slight perspective distortion like a front camera, camera slightly above eye level. Faces large in frame (head+shoulders), but the edge of the platform and the grating beneath them must be visible, and through the mesh — depth/emptiness and the skyline far below, so the height reads immediately. No background blur — background should be legible.

Location: the uppermost service platform of the building's spire/mast structure, a narrow area of galvanized steel open grating with square cells, visible metal ribs, edge profile trim, bolts/nuts/washers, mounting plates. Right next to the couple — a technical unit: a metal box with a control panel, several round buttons, switches/terminals, cables in conduit. No readable text/labels. Nearby, mounted aviation warning lights: two red dome lamps in metal housings. Behind them — the lattice antenna/mast structure with steel diagonal braces, joint connections and cables, rising upward beyond the frame. Background: the recognizable skyline far below — a dense grid of skyscrapers, rivers, parks in the distance, light atmospheric haze, clear daylight (or soft golden hour), overwhelming sense of extreme height.

Outfits (strictly as in the references): {{의상_예_both_in_a_total-black_look:_she_wears_a_black_T-shirt,_black_high-waist_pants,_silver_hoop_earrings;_he_wears_a_black_ribbed_tank_top_and_black_pants}}. No masks or coverings on either face — faces fully open.

Quality/photorealism: photo raw style, Sony A7R look, ultra photorealistic, high detail, sharp focus on faces, natural colors, realistic shadows and contact shadow under the body/legs on the grating, no CGI.

Negative prompt: face change, identity drift, different makeup, different hair, any face covering on either person, balaclava/mask/bandana, outfit change, wrong accessories, extra fingers/limbs, warped hands, floating, mismatched shadows, blur, plastic skin, CGI look, text, watermark, UI, logos.`,
      tip: "두 사람의 얼굴 사진을 각각 업로드한다. 원본은 특정 의상(고양이 귀 비니·초커 등)을 길게 지정했는데 '의상' 빈칸 하나로 줄였다. 건물을 롯데월드타워 등으로 바꿀 수 있다.",
      tags: ["이미지", "셀카", "커플", "합성", "참고 사진"],
      sources: [{ name: "내 드라이브: Empire State Selfie Prompt.pdf", url: "https://drive.google.com/file/d/1E5X1KYJGHLYbNEILQk1r_jQgu8NS-d7B/view" }],
      drive: { fileId: "1E5X1KYJGHLYbNEILQk1r_jQgu8NS-d7B", title: "Empire State Selfie Prompt.pdf", modifiedTime: "2026-07-05T03:25:57.599Z" },
    },
    {
      id: "drive-then-and-now-self",
      title: "어린 나와 지금의 나 마주보기",
      en: "Eternal Legacy Throwback",
      cat: "image",
      type: "drive",
      summary: "왼쪽엔 연도가 적힌 어린 시절의 나, 오른쪽엔 턱을 괴고 그 아이를 바라보는 지금의 나. 따뜻한 스튜디오 감성 사진.",
      when: "생일·기념일, 회고 게시물, 감동 콘텐츠.",
      prompt: `Create a picture with the following details:
On the left: a child version of me looking with an innocent smile to the right, with "{{어린_시절_연도_예_1995}}" written above, wearing a light grey t-shirt and blue jeans.
On the right: the present version of me (match face) sits with hands under the chin and looks at the child with a calm smile, with "{{현재_연도_예_2026}}" written above, wearing a white t-shirt and blue jeans.
Studio background: plain and soft.
Lighting: soft, cinematic, warm (or a black-and-white photo).
Style: professional, minimal, emotional photography, focusing on feelings and visual communication between the two versions.
Make the picture look so real, like a real photoshoot. Keep my original features without changing. Photo size 4:5.`,
      tip: "지금 얼굴 사진을 업로드한다. 어릴 적 사진도 함께 올리면 아이 얼굴이 더 닮는다.",
      tags: ["이미지", "인물 사진", "감성", "회고", "참고 사진"],
      sources: [{ name: "내 드라이브: Eternal Legacy Prompt.pdf", url: "https://drive.google.com/file/d/1HZBOMk_akNoAvvzZDRaDRL78U3EkcCPf/view" }],
      drive: { fileId: "1HZBOMk_akNoAvvzZDRaDRL78U3EkcCPf", title: "Eternal Legacy Prompt.pdf", modifiedTime: "2026-05-20T23:11:42.161Z" },
    },
    {
      id: "drive-sketch-to-couture",
      title: "디자인 스케치에서 걸어 나오는 모델",
      en: "Fashion Flat-Lay Composition",
      cat: "image",
      type: "drive",
      summary: "나무 책상 위 패션 디자인 종이를 찢고 내가 걸어 나온다. 상반신은 실사, 하반신은 아직 연필 스케치인 컨셉-투-쿠튀르 화보.",
      when: "패션·디자인 포트폴리오, 브랜드 런칭 이미지.",
      prompt: `{
  "image_prompt": {
    "identity_preservation": "Use the uploaded photo as the subject reference. Preserve face, identity, skin tone, and proportions accurately for either male or female.",
    "scene": "A high-fashion conceptual flat-lay composition on a textured wooden studio table. A large sheet of premium ivory paper lies centered, partially torn open in an organic sculptural way, revealing a real human model emerging from within the paper as if stepping out of a design concept into reality.",
    "subject": "The same person appears as a luxury fashion model stepping forward from the torn paper. Upper body fully photorealistic wearing {{의상_예_a_tailored_couture_navy_blue_suit}}. The lower body remains partially illustrated in high-detail fashion sketch style, blending seamlessly into realism.",
    "pose": "Confident forward walking pose, hands in pockets or relaxed styling gesture. One leg stepping out of the paper tear. Body posture elegant, editorial, runway-like. Strong fashion presence.",
    "expression": "Calm, confident, slightly intense editorial gaze. Luxury fashion attitude. Effortless and composed.",
    "paper_interaction": "The torn paper edges must be highly detailed, layered, curled, and tactile, casting realistic shadows. The tear looks dynamic and dimensional, as if breaking through a concept sketch into reality.",
    "sketch_style": "The lower half sketch must resemble high-end fashion design illustration: expressive pencil strokes, refined anatomy lines, shading gradients, fabric construction marks, tailoring guides, and couture sketch detailing. Not rough — elegant and intentional.",
    "details_on_paper": "Surrounding the sketch are artistic handwritten notes and diagram arrows in a refined editorial style, with fashion phrases such as: 'concept evolution', 'silhouette study', 'tailoring structure', 'form refinement', 'couture direction'. Typography looks like designer annotations, not basic labels.",
    "props": "A premium wooden pencil and subtle charcoal smudges placed naturally on the paper. Optional luxury tools like a metal ruler or sketchbook corner for added realism.",
    "composition": "Top-down 3/4 angle with slight perspective, not perfectly flat. The paper is centered, with negative space around it. The subject emerging from the page becomes the focal point.",
    "lighting": "Cinematic soft directional lighting from one side, creating depth, shadows under torn paper edges, and sculpting the model's face and body. Slight warm highlights with subtle contrast.",
    "color_grading": "Muted luxury tones: warm beige paper, deep blacks, soft wood browns, slightly desaturated palette with cinematic contrast. Subtle film grain for editorial realism.",
    "camera": "Shot on full-frame camera, 50mm lens, shallow depth of field but keeping paper and subject sharp. High dynamic range and realistic texture reproduction.",
    "style": "Ultra-realistic fine art fashion editorial, concept-to-couture transformation, luxury campaign aesthetic, Vogue-style creative direction.",
    "quality": "Extremely detailed, photorealistic skin texture, premium fabric detail, refined sketch integration, realistic paper physics, no cartoon look, no AI artifacts."
  },
  "negative_prompt": "cartoon, CGI, low detail sketch, messy drawing, bad anatomy, distorted face, extra limbs, flat lighting, cheap clothing, unrealistic paper tear, blurry, oversharpened, generic text, bad typography, low-fashion styling"
}`,
      tip: "전신 사진을 먼저 업로드한다. 여성이면 의상 예: a structured blazer with a tailored dress. 빈칸 값에 큰따옴표를 넣지 않는다(JSON).",
      tags: ["이미지", "패션", "스케치", "합성", "JSON 프롬프트"],
      sources: [{ name: "내 드라이브: Fashion Flat-Lay Composition Prompt.pdf", url: "https://drive.google.com/file/d/1uF5xgKqRjfCTFhGo2HpYHyFjnVdhKhKA/view" }],
      drive: { fileId: "1uF5xgKqRjfCTFhGo2HpYHyFjnVdhKhKA", title: "Fashion Flat-Lay Composition Prompt.pdf", modifiedTime: "2026-06-30T04:52:56.953Z" },
    },
    {
      id: "drive-luxury-brand-universe",
      title: "럭셔리 패션 브랜드 세계관 설계",
      en: "Luxury Brand Universe Strategy",
      cat: "planning",
      type: "drive",
      summary: "AI에게 패션 하우스 크리에이티브 디렉터 역할을 주고, 이후 모든 캠페인 이미지가 같은 세계관에 속하도록 브랜드 정체성 전체를 먼저 설계하게 한다.",
      when: "이미지를 여러 장 만들기 전에 일관된 브랜드·캠페인 기준부터 세울 때. 패션 외 브랜드에도 응용.",
      prompt: `Act as the Creative Director of a luxury {{분야_예_fashion}} house.

Create a complete brand identity for a {{콘셉트_예_surreal}} brand inspired by {{참고_브랜드_예_Jacquemus,_Loewe,_Miu_Miu_and_Gentle_Monster}}.

The brand should feel:
• {{느낌_예_Powerful,_Mysterious,_Editorial,_Surreal,_Impossible_but_believable}}

Create:
• Brand Name
• Brand Story
• Brand Essence
• Brand Personality
• Brand DNA
• Creative Direction
• Visual Language
• Campaign Theme
• Model Guidelines
• Wardrobe Guidelines
• Accessories
• Color Palette
• Material Library
• Lighting Style
• Camera Style
• Composition Rules
• CGI Style
• Fashion References

Keep everything consistent so every future campaign belongs to the same universe.`,
      tip: "ChatGPT·Claude 같은 대화형 AI에 먼저 쓴다. 원본 가이드의 순서: 브랜드 전략 → 모델 시트(앞·옆·뒤) → 가방 디자인 시트 → 소재 보드 → 색상표 → 액세서리 시트 → 가이드라인 보드 → 캠페인 이미지. 다음 단계는 '거대 오브제 초현실 패션 캠페인' 카드.",
      tags: ["브랜딩", "기획", "크리에이티브 디렉션", "역할 부여", "세계관"],
      sources: [{ name: "내 드라이브: Fashion Giant Prompt .pdf", url: "https://drive.google.com/file/d/1RV_QlB6RY4Hx2Wdfjkoy4wRzW_1Pm9MR/view" }],
      drive: { fileId: "1RV_QlB6RY4Hx2Wdfjkoy4wRzW_1Pm9MR", title: "Fashion Giant Prompt .pdf", modifiedTime: "2026-07-06T08:52:28.960Z" },
    },
    {
      id: "drive-surreal-giant-campaign",
      title: "거대 오브제 초현실 패션 캠페인",
      en: "Surreal Fashion Giant Campaign",
      cat: "image",
      type: "drive",
      summary: "사막·하늘을 배경으로 거대한 사마귀·복숭아·꽃 같은 오브제와 무표정한 모델이 함께 선, 핑크·세이지 색의 초현실 럭셔리 화보.",
      when: "같은 세계관의 캠페인 이미지를 여러 장 일관되게 만들 때.",
      prompt: `{{장면_예_A_giant_15-meter_sage_green_praying_mantis_stands_behind_the_model_like_a_silent_bodyguard_in_an_endless_desert._The_insect_looks_calm_rather_than_threatening,_its_enormous_pink_eyes_reflecting_the_sky_while_the_model_stands_motionless_with_one_hand_inside_her_pocket.}}

Luxury surreal fashion campaign, hyperreal Hollywood CGI, impossible but believable, editorial fashion photography, oversized structured pastel pink power suit, matching wide-leg tailored trousers, white luxury sunglasses, structured pink handbag, sleek center-parted low bun, confident mysterious female model, minimal emotion, luxury magazine styling, giant surreal object, vibrant blush pink and saturated sage green color palette, bright cinematic blue sky, soft white clouds, warm golden sunlight, high color separation, glossy luxury finish, ray-traced lighting, Unreal Engine 5 realism, ILM quality CGI, Weta Digital realism, physically accurate materials, premium fashion campaign, Vogue editorial, centered composition, minimal background, ultra detailed, 8K, 4:5

Color booster: rich blush pinks, saturated sage greens, vibrant editorial color grading, premium luxury color science, bright cinematic blue sky, crisp white clouds, glossy highlights, clean whites, vivid but elegant colors, high dynamic range, premium magazine finish, subtle Kodak warmth.`,
      tip: "장면만 바꾸고 아래 두 문단(공통 스타일·색 보정)은 그대로 둬야 시리즈가 일관된다. 원본의 20개 장면 중 예: 집채만 한 분홍 복숭아 위에 앉은 모델 / 8m 분홍 알을 깨고 걸어 나오는 모델 / 건물 크기 핸드백 모서리에 걸터앉은 모델 / 거울 같은 물 위에 선 모델과 떠 있는 복숭아. 같은 모델 사진을 계속 업로드하면 인물도 고정된다.",
      tags: ["이미지", "패션", "초현실", "캠페인", "시리즈"],
      sources: [{ name: "내 드라이브: Fashion Giant Prompt .pdf", url: "https://drive.google.com/file/d/1RV_QlB6RY4Hx2Wdfjkoy4wRzW_1Pm9MR/view" }],
      drive: { fileId: "1RV_QlB6RY4Hx2Wdfjkoy4wRzW_1Pm9MR", title: "Fashion Giant Prompt .pdf", modifiedTime: "2026-07-06T08:52:28.960Z" },
    },
    {
      id: "drive-football-trading-card",
      title: "축구 선수 트레이딩 카드",
      en: "Football Trading Card Poster",
      cat: "image",
      type: "drive",
      summary: "내가 국가대표 선수가 된 홀로그램 수집 카드. 능력치·포지션·등번호와 나라 색의 유니폼, 역동적인 포즈.",
      when: "축구 팬 프로필, 생일·팀 이벤트 기념 카드.",
      prompt: `Create a premium portrait-format poster in an authentic football trading card style, inspired by high-end collectible football player cards. The design should feature a sophisticated trading card frame with a modern and luxurious layout, showcasing the subject from the uploaded image as a professional {{국가대표_예_South_Korea}} player. Include a realistic player rating section, a national-inspired emblem, player information elements, and subtle holographic foil effects that enhance the premium collectible-card appearance.

The subject must wear a stylish and modern {{국가대표_예_South_Korea}} jersey, selecting a design variation that feels fresh, fashionable, and visually distinctive rather than generic. The jersey should reflect the colors and identity associated with {{국가대표_예_South_Korea}}, while maintaining a premium contemporary sportswear aesthetic.

Avoid copying the exact pose from the reference image. Instead, create a dynamic, elegant, and confident pose with natural body language, strong posture, and expressive facial emotion. The subject should embody the presence of an international football superstar and fashion model — charismatic, energetic, powerful, and sophisticated rather than stiff or static.

Enhance the composition with football-themed decorative elements: holographic accents, metallic textures, geometric patterns, premium card details, dynamic light streaks, subtle particle effects, championship-inspired ornaments, modern sports graphics, layered visual depth, and luxury finishing details — visually rich yet clean.

Include realistic trading-card information:
• Player Name: {{이름}}
• National Team: {{국가대표_예_South_Korea}}
• Position: {{포지션_예_FW}}
• Rating: {{능력치_예_91}}
• Age: {{나이}}
• Number: {{등번호_예_7}}
• Additional Stats: {{세부_능력치_예_PAC_92_SHO_88_PAS_85_DRI_90_DEF_40_PHY_78}}

Typography must be highly eye-catching, premium, and contemporary, with bold distinctive sports-inspired fonts for ratings, names, and statistics. Strong, dynamic text hierarchy.

The background should complement the visual identity of {{국가대표_예_South_Korea}} with subtle national-inspired motifs, premium lighting effects, dimensional textures, and atmospheric depth without clutter.

Modern, trendy, luxurious, collectible, social-media-worthy. Ultra-detailed realistic rendering, premium cinematic lighting, razor-sharp textures, professional sports graphic design quality, 8K.`,
      tip: "사진을 먼저 업로드한다. 원본 제목의 'FIFA' 상표 표현은 일반적인 '축구 트레이딩 카드'로 바꿨다.",
      tags: ["이미지", "스포츠", "축구", "캐릭터 카드", "참고 사진"],
      sources: [{ name: "내 드라이브: FIFA Trading Card Poster Prompt.pdf", url: "https://drive.google.com/file/d/1hDnSp5l2aINakZD-bRMtOR-beSlv84sk/view" }],
      drive: { fileId: "1hDnSp5l2aINakZD-bRMtOR-beSlv84sk", title: "FIFA Trading Card Poster Prompt.pdf", modifiedTime: "2026-06-04T05:27:02.832Z" },
    },
    {
      id: "drive-football-blister-toy",
      title: "블리스터 포장 축구 선수 피규어",
      en: "Football Collectible Toy",
      cat: "image",
      type: "drive",
      summary: "나를 플라스틱 포장 속 축구 선수 장난감으로. 공·콘 같은 소품과 그 나라 문화를 살짝 비튼 웃긴 소품 2개 포함.",
      when: "축구 팬 선물, 재미있는 굿즈 콘셉트.",
      prompt: `Using the uploaded image as reference, transform the subject into an original premium collectible toy in sealed blister packaging labeled "{{포장_이름}}". Style the character as a fictional professional soccer player inspired by "{{나라_예_South_Korea}}" using original colors, patterns, and culturally inspired details only.

Include generic unbranded soccer accessories (such as a ball, cones, shin guards, or water bottle) plus 2 subtle humorous cultural touches based on the country selected. The design must avoid all team kits, league branding, federation logos, tournament imagery, recognizable jersey patterns, athlete likenesses, or sportswear brand identities.

Use a modern collectible toy aesthetic with glossy blister plastic, matte cardboard backing, polished vinyl textures, injection-molded plastic texture. Molded plastic hair with chunky sculpted grooves, not individual strands. Realistic reflections with soft specular highlights, and a premium shelf-ready look. High-realism digital render, aspect ratio 9:16.`,
      tip: "사진을 먼저 업로드한다. 실제 팀·브랜드 로고를 피하도록 원본이 이미 잘 설계돼 있다.",
      tags: ["이미지", "피규어", "축구", "패키지", "참고 사진"],
      sources: [{ name: "내 드라이브: Football Collectible Toy Prompt.pdf", url: "https://drive.google.com/file/d/1xtlC0ucgpv2SqdlDL42GKSbGbZ2YT6v9/view" }],
      drive: { fileId: "1xtlC0ucgpv2SqdlDL42GKSbGbZ2YT6v9", title: "Football Collectible Toy Prompt.pdf", modifiedTime: "2026-06-14T09:06:00.639Z" },
    },
    {
      id: "drive-frame-break-phone-collage",
      title: "사진 칸을 뚫고 나오는 휴대폰 화면 콜라주",
      en: "Frame Break Effect Collage",
      cat: "image",
      type: "drive",
      summary: "휴대폰 사진 공유 화면처럼 둥근 사진 카드를 배치하고, 그 속 인물의 다리·가방이 카드 밖으로 튀어나오는 입체 효과.",
      when: "패션·일상 사진을 감각적으로 보여주는 SNS 게시물.",
      prompt: `Transform the uploaded image into a highly stylized iOS photo-selection interface collage while keeping all iPhone / iOS system elements authentic and photorealistic. 4:5 ratio. The final image should look like a real screenshot captured from an iPhone while selecting or sharing photos inside Instagram Stories, iOS Photos, or the native Share Sheet.

IMPORTANT:
- Preserve the real iOS interface design: authentic proportions, spacing, typography, icons, buttons, status bar, navigation layout.
- Do not redesign the operating system, do not create a futuristic UI, do not invent fake app elements.

MAIN VISUAL STYLE: editorial fashion collage, Pinterest / Are.na / luxury moodboard aesthetic, rounded rectangle image cards, minimal luxury lifestyle feeling, neutral beige / gray / soft white palette, soft daylight, realistic shadows, subtle grain and phone screenshot compression, spacious clean layout, elegant asymmetrical composition.

VERY IMPORTANT — FRAME BREAK EFFECT: The subject MUST physically break outside the image frame boundaries, dimensional and realistic:
- legs extending beyond the rounded photo card
- shoes overlapping the white UI background
- hands, bags, hair, jackets, or clothing protruding outside the crop
- layered overlap between neighboring image cards
- depth illusion as if the subject exists above the interface
The overlap must look natural and integrated — NOT like a sticker pasted on top.

COMPOSITION: one large dominant central image, several smaller supporting images around it, rounded corners everywhere, authentic share-sheet layout, realistic mobile screenshot proportions, large white negative space, editorial balance.

VISUAL MOOD: luxury editorial photography, casual European street fashion, curated lifestyle archive, minimalist tech aesthetic, polished but organic.
LIGHTING: soft daylight, muted contrast, realistic reflections, subtle shadows, natural depth.

DO NOT: distort the UI, replace system fonts, create fantasy interface elements, flatten the collage, make it look like a poster.`,
      tip: "전신 패션 사진을 올리면 효과가 잘 산다. 원본의 반복 강조 문장을 줄였다.",
      tags: ["이미지", "콜라주", "패션", "입체 효과", "참고 사진"],
      sources: [{ name: "내 드라이브: Frame Break Effect Collage Prompt.pdf", url: "https://drive.google.com/file/d/1kq6KfcClNLv495twvdCUavcs-_TaXiXx/view" }],
      drive: { fileId: "1kq6KfcClNLv495twvdCUavcs-_TaXiXx", title: "Frame Break Effect Collage Prompt.pdf", modifiedTime: "2026-06-05T05:17:58.055Z" },
    },
    {
      id: "drive-gashapon-chibi",
      title: "가챠 캡슐 속 SD 피규어",
      en: "Gashapon Capsule Chibi",
      cat: "image",
      type: "drive",
      summary: "손에 든 투명 가챠 캡슐 안에 머리 크고 몸 작은 나의 SD(치비) 피규어가 앉아 있는 사실적인 사진.",
      when: "귀여운 프로필, 굿즈 콘셉트, 선물용 이미지.",
      prompt: `Create a hyper-realistic photograph of a hand gently holding a transparent gashapon capsule toy. Inside the capsule is an ultra-cute chibi 3D figurine version of the person in the uploaded photo — big head, tiny body, glossy anime-figure finish, same hairstyle, same outfit, same facial features preserved perfectly. The figurine sits in a natural pose on a small round base inside the capsule. The capsule is clear with a {{캡슐_색_예_soft_pink}} top half. Background is softly blurred (bokeh) showing a bright, clean pastel-toned room or toy store shelf. Lighting is soft studio-quality, showing reflections on the capsule surface. The overall mood is cute, collectible, and Instagram-worthy. The person's identity must be 100% recognizable in the chibi figurine.`,
      tip: "전신 사진을 올리면 옷까지 닮는다.",
      tags: ["이미지", "피규어", "치비", "귀여움", "참고 사진"],
      sources: [{ name: "내 드라이브: Gashapon Capsule Chibi Prompt.pdf", url: "https://drive.google.com/file/d/1ims7DTm7s0tIux2R6wr00eJuKoLqNJIV/view" }],
      drive: { fileId: "1ims7DTm7s0tIux2R6wr00eJuKoLqNJIV", title: "Gashapon Capsule Chibi Prompt.pdf", modifiedTime: "2026-05-20T23:08:06.008Z" },
    },
    {
      id: "drive-fingernail-painter",
      title: "손톱 위 꼬마 화가",
      en: "Giant Human Fingernail Portrait",
      cat: "image",
      type: "drive",
      summary: "거대한 손톱 위에 의자를 놓고 앉은 아주 작은 화가가 명화(또는 내 초상)를 그리고 있는 미니어처 접사 사진.",
      when: "미니어처 아트 감성 이미지, 네일아트·미술 콘텐츠.",
      prompt: `A close-up, hyper-realistic photograph of a tiny artist sitting on a stool and painting {{그림_예_a_portrait_of_the_person_in_the_uploaded_photo}} on a giant human fingernail. The miniature painter holds a round palette and a thin brush, carefully recreating the soft lighting and detailed brushwork of a classic masterpiece. The nail surface is smooth and glossy, and the background is softly blurred to emphasize the intricate scene.`,
      tip: "사진을 올리면 손톱 위 그림이 내 초상이 된다. 사진 없이 'the Mona Lisa' 같은 명화 이름을 넣어도 된다.",
      tags: ["이미지", "미니어처", "초현실", "접사"],
      sources: [{ name: "내 드라이브: Giant Human Fingernail Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1a3GqgQEeER4uJvGQlVEnPhG2cGM_h1Kh/view" }],
      drive: { fileId: "1a3GqgQEeER4uJvGQlVEnPhG2cGM_h1Kh", title: "Giant Human Fingernail Portrait Prompt.pdf", modifiedTime: "2026-07-04T15:10:15.659Z" },
    },

    /* ── 2026-12-02 묶음 6 ── */
    {
      id: "drive-giant-at-landmark",
      title: "랜드마크 옆 평화로운 거인",
      en: "Giant World Illusion",
      cat: "image",
      type: "drive",
      summary: "60m 거인이 된 내가 유명 랜드마크 옆에 앉아 피자·커피를 즐기고, 관광객들이 그걸 사진 찍는 사실적인 여행 사진.",
      when: "여행지 재미 합성, SNS 시리즈 콘텐츠.",
      prompt: `Use the uploaded reference image. Preserve the subject's exact identity including facial structure, hairstyle, skin texture, eye shape, body proportions, clothing details, accessories, and natural appearance.

Transform the subject into a peaceful giant human approximately {{키_예_200_feet}} tall, {{행동_예_sitting_comfortably_on_top_of_the_Sydney_Opera_House_while_happily_pulling_apart_a_giant_slice_of_cheesy_pizza}}. The giant should appear physically grounded with realistic contact shadows, correct perspective, proportional scaling, and natural environmental integration.

Hundreds of tourists gather nearby photographing the giant with smartphones. Realistic architecture, believable {{조명_예_warm_golden-hour}} lighting, cinematic travel photography, authentic crowd reactions, premium photorealistic textures, accurate reflections, atmospheric depth, and documentary-style realism. Ground-level camera perspective so the scale feels physically present.

No destruction, no panic, no fantasy magic. The scene should feel like a once-in-a-lifetime tourist event captured by a professional travel photographer.`,
      tip: "사진을 먼저 업로드한다. 행동 예(원본): 빅벤 옆에서 김 나는 종이컵 커피 / 타임스스퀘어 빌딩에 기대 피자 조각을 카메라 쪽으로 내밀기 / 비 오는 시부야 교차로에 쪼그려 앉아 막대사탕 내밀기 / 루브르 피라미드 옆 받침대에 앉기. 비결: 거인이 늘 바닥·지붕에 닿아 있고, 군중이 '사진 찍는' 반응을 하며, 카메라는 땅 높이.",
      tags: ["이미지", "합성", "여행", "초현실", "참고 사진"],
      sources: [{ name: "내 드라이브: Giant World Prompt Guide.pdf", url: "https://drive.google.com/file/d/1O2vyN5D7poBWu7t8-1_-lB_DCLp2r-uS/view" }],
      drive: { fileId: "1O2vyN5D7poBWu7t8-1_-lB_DCLp2r-uS", title: "Giant World Prompt Guide.pdf", modifiedTime: "2026-07-04T16:49:12.945Z" },
    },
    {
      id: "drive-map-app-collage",
      title: "지도 앱 화면에서 걸어 나오는 나",
      en: "Map Navigation Collage Poster",
      cat: "image",
      type: "drive",
      summary: "경로·핀·길안내 화살표·위성지도가 겹친 지도 앱 화면을 배경으로 내가 걸어 나오는 여행 콜라주 포스터.",
      when: "여행 기록·여행 계획 공유 이미지.",
      prompt: `Subject wearing {{의상_예_a_neon_blue_sweatshirt,_sweat_pants,_and_white_sneakers}}. Location: {{장소_예_Seoul}}.

An ultra-detailed digital collage poster featuring a person based on the uploaded reference photo as the main focal point, realistically stepping out from an expansive map-navigation-app-inspired environment. The background contains detailed city maps of the location, route paths, location pins, navigation arrows, destination cards, traffic indicators, satellite views, and travel information panels layered across the composition. Additional portrait snapshots display matching views of the subject without altering the facial structure of the uploaded reference photo. Bright daylight illumination, realistic map textures, dimensional interface layers, travel-inspired storytelling, highly detailed digital elements, premium collage composition, immersive navigation theme, realistic perspective, commercial-quality poster artwork, 8K resolution.`,
      tip: "사진을 먼저 업로드한다. 원본은 'Google Maps-inspired'라고 썼다 — 그대로 넣으면 익숙한 지도 앱 화면에 더 가까워진다.",
      tags: ["이미지", "여행", "콜라주", "지도", "참고 사진"],
      sources: [{ name: "내 드라이브: Google Maps Collage Poster Prompt.pdf", url: "https://drive.google.com/file/d/1yx4d-e0wCJHyZdY-yeNGw3dYTm8R1JWN/view" }],
      drive: { fileId: "1yx4d-e0wCJHyZdY-yeNGw3dYTm8R1JWN", title: "Google Maps Collage Poster Prompt.pdf", modifiedTime: "2026-06-03T08:27:11.910Z" },
    },
    {
      id: "drive-open-world-game-poster",
      title: "오픈월드 게임 홍보 포스터",
      en: "Open-World Game Key Art Poster",
      cat: "image",
      type: "drive",
      summary: "극단적 로우앵글의 전신 주인공(나)과 뒤편 몽타주 칸마다 미션을 수행하는 내 모습, 네온 해안 도시. 범죄 액션 게임 키 아트풍.",
      when: "게이머 프로필, 친구 생일 깜짝 포스터.",
      prompt: `Convert this image into a 3:4 open-world crime action game poster for the character standing full-body confidently from an extreme low camera angle: high-energy, collage-driven cinematic poster art in a AAA game's promotional language, preserving the subject's face and pose for immediate recognition while allowing full creative re-layout of background, props, and color-driven mood.

CHARACTER: Render the subject as the poster's central playable character in a full-body standing shot, with supporting vignette figures in the same frame; preserve facial likeness and signature accessories. Translate clothing into stylized game-asset costume blocks with sharp edge read, layered foreground/backdrop separation, and strong silhouette hierarchy.

FACE & ANATOMY: Realistic-but-stylized proportions, clean jaw definition, crisp eyebrow planes; eyes retain recognizable placement but reduced microdetail. Body ratios realistic with confident standing posture; hands simplified for legibility.

ENVIRONMENT: Develop the background into a {{배경_도시_예_Miami-style_neon_coastal_city}} montage: show the same character doing different missions in each montage shape in the background. Layered midground architecture, palm silhouettes, fast cars, and neon signage arranged in a triangular composition that points to the main portrait, without overpowering it.

RENDER: Stylized digital game-poster illustration. Hard-contour vector-aware paint with painterly texture accents, crisp ink-like edgework, selective halftone grit in background planes. Softened cel-to-painterly hybrid shading with strong rim highlights and high-contrast cast shadows; no photographic depth-of-field.

COLOR & LIGHT: Saturation-forward palette anchored in warm magentas, teal-cyan contrast accents, saturated gold highlights, and deep near-black shadows. Cinematic key light from upper-left with neon rim accents; highlights clipped for graphic punch.

MATERIALS: Skin smooth stylized matte without photographic pores. Hair in layered painterly strokes with specular strips for neon catch. Clothing and vehicles with clean specular blocks, brushed metal sheens, and soft fabric matte fills.

DETAILS: Bold title area at upper center reading "{{제목_예_VICE_STORIES}}". Integrate props (car silhouettes, palm trees, skyline) as separated graphic planes with light bloom halos and selective film grain. Minimal paper grain and a few controlled brush-scuff marks for authentic promo texture.

STYLE EXCLUSIONS: photorealistic live-action photography, anime cartooning, flat icon vector art, vintage film treatments, plastic toy or chibi styles.`,
      tip: "전신 사진을 먼저 업로드한다. 원본은 특정 게임(GTA VI) 공식 로고를 그대로 넣으라고 했는데, 상표 로고 대신 내가 정한 제목을 넣도록 바꿨다.",
      tags: ["이미지", "게임", "포스터", "일러스트", "참고 사진"],
      sources: [{ name: "내 드라이브: GTA VI Poster Style Prompt.pdf", url: "https://drive.google.com/file/d/1l_efybrFEgCQSFVIIw4i9ab_0GOgJpzh/view" }],
      drive: { fileId: "1l_efybrFEgCQSFVIIw4i9ab_0GOgJpzh", title: "GTA VI Poster Style Prompt.pdf", modifiedTime: "2026-05-20T23:12:48.292Z" },
    },
    {
      id: "drive-text-projection-portrait",
      title: "얼굴에 비친 빛 글자 초상",
      en: "Cinematic Text-Projection Portrait",
      cat: "image",
      type: "drive",
      summary: "어두운 밤 도시에서, 붉게 빛나는 글자가 프로젝터로 비춘 것처럼 얼굴 굴곡을 따라 휘어 맺히는 시네마틱 인물 사진.",
      when: "강렬한 프로필, 앨범·영화 포스터풍 이미지.",
      prompt: `Using the uploaded reference images, create a highly realistic cinematic portrait of the same person {{장소_예_standing_in_a_dark_urban_street_at_night}}.

Keep the face, hairstyle, facial structure, skin texture, age and appearance identical to the reference images.

Dark cinematic environment, dramatic lighting, shallow depth of field, realistic skin texture, ultra realistic photography.

Add glowing {{글자_색_예_red}} projected text across the face, neck and clothing. The projection should wrap naturally around facial contours exactly like real projection mapping.

High contrast shadows, subtle bloom effect, moody atmosphere, cinematic color grading, masterpiece quality.`,
      tip: "정면·옆·위·아래 등 각도가 다른 사진 3~8장을 함께 올리면 얼굴이 가장 정확하다. 장소 예: 지하철역, 밤의 카페, 폭우 속, 네온 골목, 옥상, 호텔 복도. 얼굴이 달라지면 'Match the person's face exactly to the uploaded reference images. Prioritize identity consistency over artistic changes.'를 덧붙인다. 원본은 기본 초상을 먼저 만들고 그 위에 투사 효과를 편집하는 2단계도 소개한다.",
      tags: ["이미지", "인물 사진", "시네마틱", "빛 효과", "참고 사진"],
      sources: [{ name: "내 드라이브: How To Create This Style Using Your Own Reference Photos in ChatGPT.pdf", url: "https://drive.google.com/file/d/1ve-1dlHQ0sxF4tk1bIGUFLNUBpYZBH7K/view" }],
      drive: { fileId: "1ve-1dlHQ0sxF4tk1bIGUFLNUBpYZBH7K", title: "How To Create This Style Using Your Own Reference Photos in ChatGPT.pdf", modifiedTime: "2026-06-10T04:51:12.505Z" },
    },
    {
      id: "drive-double-exposure-travel",
      title: "이중노출 럭셔리 여행 포스터",
      en: "Double Exposure Travel Poster",
      cat: "image",
      type: "drive",
      summary: "내 옆모습 실루엣 안팎에 여행지 랜드마크·풍경이 이중노출로 섞이고, 큰 지명·태그라인·특징 3개가 들어간 관광 광고 포스터.",
      when: "여행 시리즈 캐러셀(같은 인물로 나라만 바꿔 여러 장), 여행 후기 표지.",
      prompt: `Use the uploaded image as the exact person reference. Keep the face, hairstyle, skin tone, expression, body proportions, and overall identity identical to the reference image.

Transform the image into a luxury tourism advertisement poster for {{여행지_예_JAPAN}}.

Create a sophisticated double exposure composition where iconic landmarks, architecture, landscapes, cultural elements, transportation, and famous scenery from {{여행지_예_JAPAN}} are artistically blended inside and around the subject. Research and automatically include the most iconic landmarks, architecture, scenery, culture, transportation, and landscapes associated with the destination.

Use luxury travel magazine aesthetics, elegant typography, premium tourism branding, cinematic golden hour lighting, soft cream and beige color palette, realistic photography, high-end editorial design, clean negative space, and destination storytelling.

Design the layout like a professional tourism campaign. Include:
- Large destination title at top: "{{여행지_예_JAPAN}}"
- Luxury travel tagline: "{{태그라인_예_WHERE_TRADITION_MEETS_TOMORROW}}"
- Three destination highlights with minimalist icons
- Premium brochure-style composition

Ultra realistic photography, travel advertising campaign, masterpiece quality, luxury tourism poster, 4:5 vertical format.`,
      tip: "좋은 참고 사진: 허리 위, 옆이나 먼 곳을 보는 자연스러운 표정, 깔끔한 배경. 셀카·선글라스·여러 명이 나온 사진은 피한다. 같은 사진으로 여행지만 바꾸면 인물이 일정한 시리즈가 된다. 태그라인 예: DUBAI — BEYOND THE HORIZON / PORTUGAL — WHERE STORIES STAY.",
      tags: ["이미지", "여행", "이중노출", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: How To Create Viral AI Travel Posters With ChatGPT (Complete Guide).pdf", url: "https://drive.google.com/file/d/1mdOGVi8_udtdB8B6IAsN20lOpWY3Rrlf/view" }],
      drive: { fileId: "1mdOGVi8_udtdB8B6IAsN20lOpWY3Rrlf", title: "How To Create Viral AI Travel Posters With ChatGPT (Complete Guide).pdf", modifiedTime: "2026-06-05T14:59:03.672Z" },
    },
    {
      id: "drive-crowd-formed-profile",
      title: "수천 명 군중으로 그린 옆얼굴",
      en: "Human Crowd Portrait",
      cat: "image",
      type: "drive",
      summary: "흰 바닥 위에 빽빽이 선 수천 명의 작은 사람들이 모여 내 옆얼굴 실루엣을 이루고, 가장자리 사람들은 흩어져 걸어 나간다.",
      when: "공동체·조직·브랜드 메시지를 담은 개념 이미지, 독특한 프로필.",
      prompt: `A surreal conceptual digital artwork of a {{인물_예_woman}}'s side-profile portrait entirely formed by thousands of tiny human figures standing closely together, based on the person in the uploaded picture. The crowd seamlessly shapes the face, hair, neck, and shoulders, with individual people visible in different clothing colors and poses. Some people appear to be walking outward from the silhouette, creating a dynamic dissolving effect. The scene is viewed from a slightly elevated angle on a clean white background with dramatic long shadows cast across the ground by warm directional sunlight. The composition is minimalistic yet highly detailed, symbolizing collective identity, society, and human connection. Ultra-realistic, cinematic lighting, intricate crowd details, photorealistic textures, soft neutral tones, high depth of field, 8K resolution, conceptual art style, masterpiece quality. In the bottom left corner add a small triangle with a stylized "I" inside it and the text "{{점_찍은_이름_예_P.A.I.G.E}}" beneath it. Keep the face 100% same as in the uploaded picture.`,
      tip: "옆모습 사진이 가장 잘 나온다. 원본 남성용·여성용은 외모 묘사(턱선, 안경 등)만 달라서, 묘사 대신 업로드 사진을 따르도록 합쳤다.",
      tags: ["이미지", "초현실", "개념 아트", "군중", "참고 사진"],
      sources: [{ name: "내 드라이브: Human Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1N-Owhp7_gP7e7Wz-nJ6THjORs7luPYea/view" }],
      drive: { fileId: "1N-Owhp7_gP7e7Wz-nJ6THjORs7luPYea", title: "Human Portrait Prompt.pdf", modifiedTime: "2026-05-20T23:10:37.522Z" },
    },
    {
      id: "drive-profile-pastel-diorama",
      title: "SNS 프로필 화면 3D 파스텔 디오라마",
      en: "3D Pastel Profile Diorama",
      cat: "image",
      type: "drive",
      summary: "내 SNS 프로필 화면을 둥글고 말랑한 파스텔 3D 판으로 다시 만들고, 그 앞에 작은 내가 서 있는 장난감 같은 디오라마.",
      when: "SNS 프로필·채널 소개 이미지.",
      prompt: `Create a highly detailed, ultra-cute 3D pastel diorama of me integrated into my {{SNS_예_Instagram}} profile interface. Use my real profile (see the uploaded screenshot) as a soft rounded background panel, but redesign it in a clean pastel aesthetic ({{색_예_blue,_pink,_beige_peach_tones}}), with smooth edges and a minimal, toy-like 3D style. Add a realistic mini version of me standing slightly in front of the profile panel.`,
      tip: "내 사진과 프로필 화면 캡처를 함께 업로드한다. 원본은 프로필 링크를 붙이라고 했지만, 이미지 모델은 링크를 열지 못하는 경우가 많아 캡처로 바꿨다.",
      tags: ["이미지", "3D", "디오라마", "SNS", "참고 사진"],
      sources: [{ name: "내 드라이브: IG 3D Pastel Diorama Prompt.pdf", url: "https://drive.google.com/file/d/1DJbE1mjQRgL2YQ0UJ9E9lc4S0HsJ2R0k/view" }],
      drive: { fileId: "1DJbE1mjQRgL2YQ0UJ9E9lc4S0HsJ2R0k", title: "IG 3D Pastel Diorama Prompt.pdf", modifiedTime: "2026-05-28T16:36:44.312Z" },
    },
    {
      id: "drive-couple-lockscreen",
      title: "커플 잠금화면 배경",
      en: "Couple Lockscreen Wallpaper",
      cat: "image",
      type: "drive",
      summary: "땅에서 올려다본 커플 사진에 노란 점선 테두리·낙서 꽃·하트를 얹고, 시계·위젯이 있는 휴대폰 잠금화면처럼 꾸민 배경화면.",
      when: "커플·친구 휴대폰 배경, 기념일 이미지.",
      prompt: `Ultra realistic smartphone lockscreen wallpaper, trendy couple from the uploaded photos, photographed from an extreme low-angle perspective as if the camera is placed on the ground looking upward. The woman wears {{여자_의상_예_a_neon_red_sweatshirt,_neon_red_sweat_pants,_white_sneakers}}, making a peace sign. The man wears {{남자_의상_예_a_neon_red_sweatshirt,_neon_red_sweat_pants,_white_sneakers}}, stepping confidently toward the camera. Bright blue sky background. Colorful doodle flowers, yellow dashed outline surrounding both characters, white sketch lines, hearts, sparkles and playful sticker elements. Realistic lockscreen overlay with dynamic island, lock icon, large clock {{시각_예_09:41}}, {{날짜_예_Saturday_May_16}}, battery 92%, weather widget and notification cards. Tiny chibi versions of the couple standing near the clock. Keynote-quality, ultra realistic, 8K masterpiece wallpaper. Don't change the faces. Ratio 3:4, HD.`,
      tip: "두 사람 사진을 먼저 업로드한다. 날짜를 기념일로 바꾸면 의미가 생긴다. 실제 휴대폰 화면 비율에 맞추려면 9:16으로 바꾼다.",
      tags: ["이미지", "배경화면", "커플", "낙서", "참고 사진"],
      sources: [{ name: "내 드라이브: iPhone Lockscreen Wallpaper Prompt.pdf", url: "https://drive.google.com/file/d/1NiWdbcD9_3jxWDs_SX2fc6ZFHBWZLn7o/view" }],
      drive: { fileId: "1NiWdbcD9_3jxWDs_SX2fc6ZFHBWZLn7o", title: "iPhone Lockscreen Wallpaper Prompt.pdf", modifiedTime: "2026-06-03T09:38:34.107Z" },
    },
    {
      id: "drive-convex-mirror-selfie",
      title: "편의점 볼록거울 셀카",
      en: "Convex Mirror Selfie",
      cat: "image",
      type: "drive",
      summary: "좁고 알록달록한 편의점 벽의 둥근 볼록거울에 비친 셀카. 거울 가장자리 왜곡, 플래시 반사, 거울 위 손글씨 문구.",
      when: "자연스러운 핀터레스트 감성 프로필.",
      prompt: `Ultra-realistic smartphone mirror selfie inside a tiny colorful convenience store, identity preserved exactly from reference image.

{{인물_예_Young_woman}} taking a selfie into a large circular convex mirror mounted on the wall. One hand holds the phone while the other hand holds {{소품_예_a_red_apple}} near the mirror. Wearing {{의상_예_an_oversized_yellow_sweatshirt}}.

Tiny cluttered store interior behind with snacks, posters, shelves, random colorful products, fluorescent ceiling lights, metallic surfaces, orange and red accents, cramped layout. Convex mirror distortion creates stretched curved reflections around the edges.

White playful text written across the mirror saying "{{문구_예_Hey,_It's_me!}}" in chunky soft lettering. Slight phone flash reflection, natural skin texture, realistic grain, imperfect framing, candid Pinterest-style snapshot aesthetic.`,
      tip: "얼굴 사진을 먼저 업로드한다.",
      tags: ["이미지", "셀카", "인물 사진", "감성", "참고 사진"],
      sources: [{ name: "내 드라이브: iPhone Mirror Selfie Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1Md8zsEjElk8wayjtNmi_HNgbpfM8FUO8/view" }],
      drive: { fileId: "1Md8zsEjElk8wayjtNmi_HNgbpfM8FUO8", title: "iPhone Mirror Selfie Portrait Prompt.pdf", modifiedTime: "2026-05-29T01:58:34.161Z" },
    },
    {
      id: "drive-battle-armor-portrait",
      title: "전투 후 지친 아머 슈트 초상",
      en: "Battle-Damaged Armor Suit Portrait",
      cat: "image",
      type: "drive",
      summary: "흠집 난 금속 파워 아머를 입은 내가 무너진 콘크리트 벽에 기대 지쳐 앉아 있고, 옆에 헬멧이 놓인 영화 스틸컷.",
      when: "히어로 팬아트, 극적인 프로필.",
      prompt: `Subject wearing a highly detailed, battle-damaged {{아머_예_metallic_oxblood_red_high-tech_powered_armor_suit}}. The subject is seated, exhausted, on the floor, leaning against a rough, broken concrete wall. A matching robotic helmet lies on the floor next to the subject's left leg. The lighting is cinematic and soft, casting realistic shadows. The subject's features must strictly match the provided reference identity, replacing the original face while maintaining the exact pose, armor texture, and ambient lighting.`,
      tip: "얼굴 사진을 먼저 업로드한다. 원본은 특정 영화 캐릭터의 슈트(MK 40)를 지정했다 — 원하면 아머 빈칸에 직접 적는다(개인 소장용).",
      tags: ["이미지", "히어로", "시네마틱", "팬아트", "참고 사진"],
      sources: [{ name: "내 드라이브: Iron Man Suit Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1_gzX-oTP9OHLL7GPIy1qtKftqqR45vVU/view" }],
      drive: { fileId: "1_gzX-oTP9OHLL7GPIy1qtKftqqR45vVU", title: "Iron Man Suit Portrait Prompt.pdf", modifiedTime: "2026-07-20T09:48:04.552Z" },
    },

    /* ── 2026-12-02 묶음 7 ── */
    {
      id: "drive-brick-city-builder",
      title: "블록으로 도시 만드는 나",
      en: "Brick City Diorama Poster",
      cat: "image",
      type: "drive",
      summary: "공예 책상에 앉은 내가 장난감 블록으로 지은 도시 디오라마에 랜드마크 하나를 조심스레 올려놓는 밝은 어린이 잡지풍 일러스트.",
      when: "여행 기념, 도시 소개 콘텐츠, 아이와 함께 보는 그림.",
      prompt: `Use the uploaded reference image as the primary character reference.

Create a premium vertical 3:4 editorial illustration of the same character from the reference image, sitting at a cozy craft table and building a toy-brick miniature diorama of {{도시_예_Seoul}}.

Only the character remains organic and natural. Everything else must be built from visible toy bricks: landmarks, streets, bridges, rivers, trees, vehicles, people, shops, food stalls, and tiny city details.

Preserve the character's identity, face shape, eye shape, hairstyle, age impression, expression, mood, and overall styling from the reference image. The character leans forward, gently placing a tiny brick-built landmark into the city, looking calm, proud, and imaginative.

Create a charming handmade brick city that feels built by a talented child: visible studs, interlocking bricks, playful proportions, slightly imperfect geometry, cute simplified forms, colorful but balanced details.

Include iconic landmarks and symbols of {{도시_예_Seoul}}: {{랜드마크_예_N_Seoul_Tower,_Gyeongbokgung_Palace,_Lotte_World_Tower,_the_Han_River_bridges}}.

Add local details: tiny brick people, buses, trains or subway, taxis, cafés, local shops, food stall, street lamps, crosswalks, parks, trees, flowers, river or lake, bridge, boats if relevant, and small neighborhood scenes.

Composition: vertical 3:4, character in the upper half, large brick city diorama filling the lower half, layered cityscape with foreground streets and water, middle-ground landmarks, background skyline. Rich and detailed but organized, never chaotic.

Lighting: bright neutral daylight, clean white balance, soft diffused morning light, crisp whites, gentle shadows, fresh Scandinavian children's magazine mood, soft pastel-friendly brick colors.

Style: premium children's editorial illustration, stylized 3D character, toy-brick miniature world, cozy family-home craft room, bright airy atmosphere, high detail, whimsical storytelling.

Text: bottom-right handwritten white crayon sentence: "Let's play in {{도시_예_Seoul}}!"

Negative prompt: no Play-Doh, no clay, no papercraft, no realistic architecture, no professional scale model, no changed identity, no different hairstyle, no wrong age impression, no yellow tint, no orange cast, no sepia, no dark lighting, no messy chaos, no distorted anatomy, no extra fingers, no fake text, no random letters, no logos, no watermark.`,
      tip: "사진을 먼저 업로드한다. 원본의 상표명(LEGO)은 'toy brick'으로, 원작자 워터마크 줄은 뺐다. 'LEGO-style'로 바꾸면 더 익숙한 블록 모양이 나온다.",
      tags: ["이미지", "디오라마", "여행", "일러스트", "참고 사진"],
      sources: [{ name: "내 드라이브: Lego City Poster Prompt.pdf", url: "https://drive.google.com/file/d/1Nhj5RuM7qDS3gN8CuELOK9qUHW5arJ_l/view" }],
      drive: { fileId: "1Nhj5RuM7qDS3gN8CuELOK9qUHW5arJ_l", title: "Lego City Poster Prompt.pdf", modifiedTime: "2026-05-21T03:11:04.965Z" },
    },
    {
      id: "drive-letter-cutout-portrait",
      title: "알파벳 구멍 사이로 보이는 얼굴",
      en: "Letter-Cutout Portrait",
      cat: "image",
      type: "drive",
      summary: "흰 배경에 커다란 알파벳 모양 구멍이 뚫려 있고, 그 사이로 내 얼굴과 손이 보이는 깔끔한 스튜디오 사진.",
      when: "이니셜을 활용한 프로필, 미니멀 포스터.",
      prompt: `Create a high-resolution DSLR-style portrait photo. Use the exact facial details and proportions of the referenced person (100% likeness). Design the image in a letter-cutout composition (Letter Portrait Style), shaped like the letter "{{글자_예_M}}", with the person's face and hands appearing realistically through the cutout areas.

Image requirements:
- Soft, clean studio lighting with a minimal white tone
- Ultra-sharp facial focus with high-end editorial quality
- Calm and confident half-gaze expression
- Hands positioned at the upper and lower edges of the letter shape, as if holding the cutout
- Fully photorealistic result, not digital art
- Plain white background
- Simple, soft-toned clothing that looks natural and elegant
- High resolution (8K clarity or DSLR-equivalent)`,
      tip: "얼굴 사진을 먼저 업로드한다. 이름 첫 글자를 쓰면 좋다.",
      tags: ["이미지", "인물 사진", "타이포그래피", "미니멀", "참고 사진"],
      sources: [{ name: "내 드라이브: Letter-Cutout Poster Prompt.pdf", url: "https://drive.google.com/file/d/13F30zjtKHmkZ-QhNSCi6rmXxENR7KHi-/view" }],
      drive: { fileId: "13F30zjtKHmkZ-QhNSCi6rmXxENR7KHi-", title: "Letter-Cutout Poster Prompt.pdf", modifiedTime: "2026-06-07T01:05:24.237Z" },
    },
    {
      id: "drive-ceo-headshot",
      title: "CEO 파워 프로필 사진",
      en: "CEO Power Headshot",
      cat: "image",
      type: "drive",
      summary: "어두운 스튜디오, 렘브란트 조명, 맞춤 정장으로 자신감 있는 임원 느낌을 낸 비즈니스 프로필 사진.",
      when: "링크드인·명함·회사 소개용 프로필.",
      prompt: `Use the uploaded reference image of the same person and create a CEO Power Portrait style headshot. Photorealistic, ultra-detailed, luxury corporate aesthetic, confident executive presence, direct eye contact, sharp facial features, {{의상_예_tailored_dark_business_suit,_crisp_white_shirt}}, premium lighting with dramatic Rembrandt-style shadows, clean dark studio background.`,
      tip: "정면 얼굴 사진을 업로드한다. 짧지만 핵심 요소(시선·조명·배경)가 다 들어 있어 응용하기 좋다.",
      tags: ["이미지", "프로필 사진", "비즈니스", "참고 사진"],
      sources: [{ name: "내 드라이브: LinkedIn Headshot Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1kq4Viq5LYBJU5-3aXpqOEdMY3_w12QYx/view" }],
      drive: { fileId: "1kq4Viq5LYBJU5-3aXpqOEdMY3_w12QYx", title: "LinkedIn Headshot Portrait Prompt.pdf", modifiedTime: "2026-06-08T18:41:41.424Z" },
    },
    {
      id: "drive-luxury-doll-box",
      title: "명품 패키지 속 실물 크기 패션 인형",
      en: "Luxury Fashion Doll Box",
      cat: "image",
      type: "drive",
      summary: "내가 고급 브랜드의 투명 진열 상자 안에 선 '사람 크기 패션 인형'이 된다. 상자 안엔 가방·구두 같은 액세서리가 정갈하게.",
      when: "패션 콘텐츠, 브랜드 콘셉트, 재미있는 프로필.",
      prompt: `{
  "image_prompt": {
    "identity_preservation": "Use the uploaded photo as the subject reference. Preserve the exact face, identity, skin tone, and proportions. The person must remain clearly recognizable.",
    "concept": "A luxury collectible human fashion doll concept, where the person appears inside a premium retail display box as a high-end fashion brand product.",
    "subject": "The same person standing inside a realistic life-sized packaging box, posed elegantly like a luxury mannequin but still lifelike and expressive.",
    "pose": "High-fashion editorial pose: natural, premium, and fashion-forward, not stiff.",
    "wardrobe": "Outfit strictly follows the brand identity below. High-end designer style, tailored, premium fabrics, runway-level styling.",
    "brand_system": {
      "brand_name": "{{브랜드_이름_예_my_own_brand_MAISON_JIN}}",
      "brand_style": "{{브랜드_스타일_예_minimal_Parisian_luxury_in_cream_and_black}}",
      "branding_style": "Brand name placed at the top front of the box in clean luxury typography. Packaging color palette and design reflect the brand aesthetic."
    },
    "accessories": {
      "rule": "Accessories match the brand identity and the person's style",
      "examples": "handbags, shoes, sunglasses, jewelry, watches, perfume bottles, scarves",
      "placement": "Displayed neatly inside the box like premium retail packaging, arranged symmetrically and aesthetically"
    },
    "box_design": "A premium transparent-front display box with subtle reflections, soft shadows, and realistic packaging depth. Interior designed like a mini luxury boutique or wardrobe space. Clean, minimal, and elegant.",
    "environment": "Clean studio background outside the box with soft shadows. Inside the box: curated luxury environment matching the brand identity.",
    "lighting": "Soft high-end commercial lighting with diffused key light, subtle rim light, and gentle reflections on the box surface.",
    "color_grading": "Brand-consistent palette. Premium, clean, editorial tone.",
    "composition": "Vertical 4:5. Full box visible with slight 3D perspective. Subject centered with accessories framing the subject.",
    "style": "Ultra-realistic luxury fashion campaign photography, editorial product advertising, collectible designer packaging concept.",
    "quality": "Photorealistic skin texture, premium fabric detail, realistic reflections, sharp focus, no cartoon look, no CGI feel."
  },
  "details": "subtle reflections, fingerprints, micro scratches on glass for realism",
  "camera": "shot with 50mm lens, slight perspective distortion for realism, commercial photography",
  "negative_prompt": "toy doll face, cartoon, CGI, plastic skin, unrealistic proportions, cluttered layout, mismatched accessories, low detail packaging, blurry text, real brand logos"
}`,
      tip: "전신 사진을 먼저 업로드한다. 원본은 실제 명품 브랜드(샤넬·디올 등)를 무작위로 골라 로고까지 넣게 했는데, 실제 상표를 흉내 내지 않도록 내 브랜드 이름과 스타일을 넣는 방식으로 바꿨다. 빈칸 값에 큰따옴표는 넣지 않는다(JSON).",
      tags: ["이미지", "패션", "패키지", "피규어", "JSON 프롬프트"],
      sources: [{ name: "내 드라이브: Luxury Doll Collectible Prompt.pdf", url: "https://drive.google.com/file/d/1N3YplLiivqij0zNFlXQB_ldw5bT8diM_/view" }],
      drive: { fileId: "1N3YplLiivqij0zNFlXQB_ldw5bT8diM_", title: "Luxury Doll Collectible Prompt.pdf", modifiedTime: "2026-06-24T17:59:20.698Z" },
    },
    {
      id: "drive-young-leader-portrait",
      title: "젊은 리더 매거진 화보",
      en: "Young Leader Magazine Portrait",
      cat: "image",
      type: "drive",
      summary: "고급 사무실 소파에 자신감 있게 앉은 나를 '주목할 젊은 리더' 경제지 화보처럼 찍은 사실적인 인물 사진.",
      when: "창업자·프리랜서 소개 사진, 동기부여용 이미지.",
      prompt: `Create a hyper-realistic business magazine "30 Under 30"-style portrait of the same {{인물_예_woman}} from the reference image (preserve the exact facial features, identity, and expression 100%). Sitting confidently on a modern luxury sofa in a high-end office or studio environment. Radiant, glowing skin tone with soft, natural makeup, subtle highlights on cheekbones, and bright, sharp eyes {{안경_예_behind_elegant_glasses}}. The expression is calm, confident, and successful. Outfit: smart professional attire (minimalist black or neutral tones), clean and modern. Year: {{연도_예_2026}}`,
      tip: "사진을 먼저 업로드한다. 원본은 실제 잡지명(Forbes)을 넣었는데, 실존 매체의 수상 기사처럼 보이지 않도록 일반 경제지 화보로 바꿨다. 안경이 없으면 안경 빈칸을 지우고 쓴다.",
      tags: ["이미지", "인물 사진", "비즈니스", "화보", "참고 사진"],
      sources: [{ name: "내 드라이브: Magazine-Style Poster Prompt.pdf", url: "https://drive.google.com/file/d/1N72PFqmPVNqzXqrVZvFG-5SLI3PpmI4v/view" }],
      drive: { fileId: "1N72PFqmPVNqzXqrVZvFG-5SLI3PpmI4v", title: "Magazine-Style Poster Prompt.pdf", modifiedTime: "2026-06-26T11:05:54.885Z" },
    },
    {
      id: "drive-palm-showroom",
      title: "손바닥 위 미니어처 매장",
      en: "Miniature Showroom on a Palm",
      cat: "image",
      type: "drive",
      summary: "손바닥 위에 놓인 유리벽 미니 매장. 안에서는 작은 사람들이 내 제품을 즐기고, 지붕엔 빛나는 3D 로고, 앞엔 배달원.",
      when: "가게·브랜드 홍보 이미지, 오픈 기념 SNS 게시물.",
      prompt: `An ultra-realistic miniature {{브랜드_이름}} showroom balanced on a human palm, designed with transparent glass walls. Inside, tiny lifelike figures are enjoying {{제품_예_handmade_donuts_and_coffee}}. On the rooftop, a glowing 3D logo shines brightly, while the front facade displays the brand name in a bold, recognizable typeface. Outside the showroom, a miniature delivery person is standing with a branded delivery bag strapped to their back, ready to deliver orders. The showroom's interior is styled like a cozy retail outlet, with miniature products and branding details on display. Lighting is cinematic with warm tones, crisp details, and natural shadows. Captured in professional product photography style, the scene conveys a vibrant, iconic, and instantly recognizable atmosphere. 1:1 square (1080x1080).`,
      tip: "내 가게 로고 이미지를 함께 올리면 로고가 정확해진다.",
      tags: ["이미지", "미니어처", "가게 홍보", "브랜딩"],
      sources: [{ name: "내 드라이브: Miniature Showroom Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1mlDM8-nAbPU8SWc_I8N3uthwnxm8WExZ/view" }],
      drive: { fileId: "1mlDM8-nAbPU8SWc_I8N3uthwnxm8WExZ", title: "Miniature Showroom Portrait Prompt.pdf", modifiedTime: "2026-07-14T16:35:49.011Z" },
    },
    {
      id: "drive-particle-render",
      title: "흑백 입자 점묘 렌더",
      en: "Monochrome Particle Render",
      cat: "image",
      type: "drive",
      summary: "검은 배경 위 수천 개의 빛나는 흰 점과 복셀 입자로 인물을 재구성하고, 아주 적은 주황 점과 얇은 모노스페이스 글자를 더한 미래적 포스터.",
      when: "테크·디자인 포트폴리오, 미니멀 포스터, 앨범 커버.",
      prompt: `Transform the uploaded image into a high-contrast monochrome particle-render aesthetic. Subject reconstructed entirely from thousands of tiny glowing white dots and voxel-like particles on a pure black background. Use point-cloud dispersion, volumetric particles, halftone density gradients, and scattered noise trails to define the silhouette. Preserve the original subject composition and pose, but simplify details into clean geometric forms. Style should feel like futuristic AI architecture visualization mixed with experimental generative art.

Visual characteristics: black background only, white particle clusters forming the subject, subtle floating debris and dissolving particles around edges, sparse {{포인트_색_예_orange/red}} accent particles (very minimal), cinematic negative space, ultra minimal, soft bloom glow on dense particle areas, depth created through particle density, abstract but recognizable silhouette, no realistic textures, no colors besides black, white, and tiny accents, brutalist futuristic design aesthetic, clean composition, vertical poster layout, slight voxel / point-cloud rendering effect, high contrast.

Typography treatment: small thin mono-space typography placed minimally on left and right sides, similar to futuristic design posters, white text only, subtle and secondary to the artwork.

Rendering style: octane render, point cloud simulation, particle system render, volumetric dispersion, procedural dots, cinematic lighting, ultra detailed, abstract minimalism.

Negative prompt: realistic shading, painterly textures, colorful backgrounds, low contrast, photorealism, messy composition, extra objects, blur, noisy artifacts, low resolution.`,
      tip: "인물뿐 아니라 제품·건물 사진에도 잘 맞는다.",
      tags: ["이미지", "제너러티브 아트", "흑백", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: Monochrome Particle-Render Prompt.pdf", url: "https://drive.google.com/file/d/1JjofMNFQ1Y9VnFbNqgugk45rbYfS7xjn/view" }],
      drive: { fileId: "1JjofMNFQ1Y9VnFbNqgugk45rbYfS7xjn", title: "Monochrome Particle-Render Prompt.pdf", modifiedTime: "2026-06-05T07:22:22.979Z" },
    },
    {
      id: "drive-brain-board-meeting-comic",
      title: "머릿속 작은 내가 회의하는 만화",
      en: "Motivational Comic Poster",
      cat: "image",
      type: "drive",
      summary: "밤에 잠 못 드는 나 주위로 작은 SD 버전의 내가 잔뜩 모여 고민거리를 하나씩 들고 회의하는, 웃기면서 응원이 되는 만화 포스터.",
      when: "공감형 SNS 콘텐츠, 힘든 시기 자기 응원 이미지.",
      prompt: `Funny motivational comic poster, {{이름}} (the person in the uploaded photo) with exact locked facial features, lying awake on the bed at night, worried but determined expression, cozy bedroom with warm lamp lighting, cinematic cartoon illustration style, detailed room interior, emotional yet humorous mood.

Around the bed, multiple tiny chibi versions of {{이름}} are busy discussing {{고민_주제_예_monthly_financial_struggles}}: {{작은_나들의_행동_예_one_holding_a_board_"Rent_Due",_one_checking_an_empty_wallet,_one_calculating_expenses_on_a_calculator,_one_searching_for_jobs_on_a_laptop,_one_holding_a_notebook_"Monthly_Budget",_one_praying_and_staying_positive,_one_drinking_tea_and_thinking_deeply}}. The main {{이름}} looks at the ceiling while all the miniature versions run around the bed representing the thoughts.

Large headline at top: "{{헤드라인_예_Trying_to_survive_this_month_without_salary...}}"
Subtitle: "{{부제_예_My_brain_preparing_financial_plans_like_a_board_meeting.}}"
Funny thought bubbles around the room.
Whiteboard near the bed: "{{화이트보드_예_SURVIVAL_PLAN:_Find_new_opportunities_·_Reduce_expenses_·_Stay_strong_·_Keep_learning_·_Never_give_up}}"
Notebook on bed: Mental Note: "This phase is temporary."

Cute chibi expressions, Instagram viral comic style, wholesome humor, highly detailed cartoon artwork, warm cinematic lighting, cozy atmosphere, vibrant colors, professional poster design, ultra-detailed, vertical 9:16.
Bottom-right corner: "{{이름}}" in stylish 2D colourful cartoon typography with bold black outline, shadow, highlights, glow effect, premium sticker-style logo, fully visible within safe margins.`,
      tip: "얼굴 사진을 먼저 업로드한다. 원본은 실존 정치인 이름을 예시로 넣었는데 내 이름 빈칸으로 바꿨다. 고민 주제를 시험·이사·육아 등으로 바꾸면 다양한 공감 만화가 된다.",
      tags: ["이미지", "만화", "치비", "공감", "참고 사진"],
      sources: [{ name: "내 드라이브: Motivational Comic Poster Prompt.pdf", url: "https://drive.google.com/file/d/1y83ewrgbjEQ1Bzas6cc0vu1Kqk6Ifs2h/view" }],
      drive: { fileId: "1y83ewrgbjEQ1Bzas6cc0vu1Kqk6Ifs2h", title: "Motivational Comic Poster Prompt.pdf", modifiedTime: "2026-06-05T04:53:31.956Z" },
    },
    {
      id: "drive-name-wall-vector",
      title: "벡터 초상 벽 앞 전신 프로필",
      en: "Name Wall Vector Portrait",
      cat: "image",
      type: "drive",
      summary: "회색 벽에 기대 선 정장 차림의 나, 옆 벽엔 흑백 다각형 벡터 초상화와 이름·직업이 새겨진 연사 소개풍 사진.",
      when: "강연자·전문가 소개, 포트폴리오 표지, 행사 연사 카드.",
      prompt: `Ultra realistic full-body portrait in 8K of the same {{인물_예_woman}} from the reference photo, wearing {{의상_예_a_clean_and_perfectly_ironed_navy_blue_blazer,_white_dress_shirt_with_a_small_lapel_microphone,_dark_navy_blue_pants_and_beige_heels}}. Casually and naturally leaning on a smooth gray studio wall, hands in pockets and one leg crossed over the other, conveying a relaxed and confident body language. Add to the wall, next to the person, a prominent vector portrait in white and black of the face and bust, with sharp and angular lines, superimposed polygonal shapes, and a minimalist and modern graphic style. Right below, add the following information: "{{이름}}" and below the name: "{{직업_예_UX_DESIGNER}}".`,
      tip: "전신 사진을 업로드한다. 원본의 남성용(갈색 구두)·여성용(베이지 힐)을 인물·의상 빈칸으로 합쳤다.",
      tags: ["이미지", "프로필 사진", "벡터", "비즈니스", "참고 사진"],
      sources: [{ name: "내 드라이브: Name Wall Vector Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1RMMHGMltRo8RTjMaTfkjlK_MSgkuUvnw/view" }],
      drive: { fileId: "1RMMHGMltRo8RTjMaTfkjlK_MSgkuUvnw", title: "Name Wall Vector Portrait Prompt.pdf", modifiedTime: "2026-06-24T17:59:54.060Z" },
    },
    {
      id: "drive-paper-sculpture-portrait",
      title: "종이 조각 흑백 초상",
      en: "Paper Identity Portrait",
      cat: "image",
      type: "drive",
      summary: "수백 장의 종이를 자르고 접어 쌓은 손작업 종이 조각으로 내 초상을 재현. 흰색~검정 무채색, 검은 배경의 갤러리 작품 사진.",
      when: "예술적인 프로필, 전시·포트폴리오용 이미지.",
      prompt: `Transform the uploaded reference photo into a Paper Identity portrait while preserving the subject's identity with extremely high facial accuracy. The face, hairstyle, facial hair, expression, eye shape, nose, lips, jawline, age, ethnicity, clothing silhouette, pose, and body proportions must remain instantly recognizable. The final artwork should look like the same person transformed into an extraordinary handcrafted paper sculpture.

Reconstruct the entire portrait as if physically handcrafted by a world-class paper sculptor using hundreds of individually cut, folded, sculpted, layered, and assembled premium paper pieces. Every surface — face, eyelids, eyebrows, eyelashes, ears, neck, clothing, accessories — is recreated with layered paper: realistic thickness, stacked construction, folded edges, precision-cut shapes, subtle paper fibers, matte cardstock texture, handcrafted depth. Nothing should appear painted, digitally illustrated, plastic, metallic, glossy, or computer-generated.

Facial identity is the highest priority: preserve exact facial proportions, eye spacing, eyelid shape, eyebrow thickness, nose structure, lips, ears, facial contours, expression, wrinkles, and facial hair, even though the face is reconstructed from layered paper geometry.

Hair: intricate paper sculpture of individually cut strips, curled ribbons, folded layers, stacked locks, matching the original hairstyle, volume, and direction. Clothing: rebuilt entirely from folded and layered paper while preserving the original outfit, collars, seams, pockets, wrinkles, and buttons. Hands (if visible): layered paper geometry with realistic anatomy.

Material: premium museum-quality matte cardstock, visible fibers, clean cut edges, origami-inspired engineering, luxury paper craftsmanship — an expensive gallery installation, not a digital effect.

Color: completely monochromatic — paper white, soft ivory, light gray, medium gray, charcoal, deep graphite, soft black. No saturated colors.

Lighting: professional soft cinematic studio lighting that emphasizes the dimensional paper layers, with realistic shadow separation between stacked pieces. No colored or glowing light.

Background: pure solid black, no textures, gradients, or objects.

Composition: vertical 4:5, framed chest-up or waist-up depending on the reference, balanced editorial negative space.

Do not include any text, typography, logos, watermarks, signatures, borders, neon effects, glowing outlines, CGI elements, painted textures, vector styles, anime, cartoon rendering, glossy or metallic materials, or accessories not present in the original reference.`,
      tip: "얼굴이 선명한 사진을 업로드한다. 원본 문장을 반복 강조 부분만 줄이고 요소는 모두 남겼다. 원본은 '마스터 참고 이미지'를 함께 올리라고 했으나 그 이미지는 PDF에 없다.",
      tags: ["이미지", "종이 공예", "흑백", "예술", "참고 사진"],
      sources: [{ name: "내 드라이브: Paper Identity Prompt .pdf", url: "https://drive.google.com/file/d/1b2T80LLP8lgey7izgBiDXVUO596W6Qze/view" }],
      drive: { fileId: "1b2T80LLP8lgey7izgBiDXVUO596W6Qze", title: "Paper Identity Prompt .pdf", modifiedTime: "2026-07-04T08:48:30.449Z" },
    },

    /* ── 2026-12-02 묶음 8 ── */
    {
      id: "drive-personal-sketchbook",
      title: "나만의 스케치북 인포그래픽",
      en: "Personal Sketchbook Poster",
      cat: "image",
      type: "drive",
      summary: "내 사진을 바탕으로 큰 초상·전신·치비·일상 장면·문구·메모를 잉크와 수채 낙서로 흩뿌린 개인 스케치북 한 페이지.",
      when: "자기소개 이미지, SNS 프로필 배너, 개성 있는 다이어리 표지.",
      prompt: `Make a "personal sketchbook" style illustrated infographic based on my attached photo. Hyper-detailed freestyle sketch, a mix of ink, watercolour and doodles on a clean white background. Distribute freely: large portraits, full-body drawings, chibi versions, everyday scenes, short phrases, and little notes to myself. Include elements about my personality: {{나의_성격·취미_예_loves_coffee,_reads_mystery_novels,_plays_guitar}}. Add tiny doodles, stars, symbols and stickers related to my personal world.`,
      tip: "얼굴이 잘 보이는 사진을 함께 올린다. 원본의 포르투갈어 단어(retratos grandes, frases)는 영어로 옮겼다. 성격·취미를 구체적으로 적을수록 소품 낙서가 풍부해진다.",
      tags: ["이미지", "스케치북", "일러스트", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Personal Sketchbook Poster Prompt.pdf", url: "https://drive.google.com/file/d/1UHQhlbdf35kRIlu1LicgbXC_TYQhzhvV/view" }],
      drive: { fileId: "1UHQhlbdf35kRIlu1LicgbXC_TYQhzhvV", title: "Personal Sketchbook Poster Prompt.pdf", modifiedTime: "2026-06-03T12:39:56.033Z" },
    },
    {
      id: "drive-plush-keychain",
      title: "봉제 인형 키링 사진",
      en: "Plush Keychain",
      cat: "image",
      type: "drive",
      summary: "첨부한 사진·이모지 속 캐릭터를 펠트 봉제 키링으로 만들어 두 손가락으로 집은 접사 제품 사진.",
      when: "굿즈 시안, 캐릭터 상품화 미리보기, 귀여운 프로필.",
      prompt: `Close-up photo of a small plush keychain of {{대상_예_the_character_in_the_attached_image}} held gently between two fingers, made of soft felt or fuzzy material, cartoon-style proportions, embroidered face with simple expressive features, character designed to resemble the reference, attached to a shiny silver keyring, neutral beige background, shallow depth of field, soft natural lighting, highly detailed texture, cute and handcrafted aesthetic, studio photography.`,
      tip: "사람 사진, 반려동물, 이모지 모두 된다. 배경색(neutral beige)을 바꾸면 상품 사진 톤을 맞출 수 있다.",
      tags: ["이미지", "굿즈", "봉제 인형", "제품 사진", "참고 사진"],
      sources: [{ name: "내 드라이브: Plush Keychain Poster Prompt.pdf", url: "https://drive.google.com/file/d/1Olf03Xd2WnAUyzNbFisiBObFyW-I3wP-/view" }],
      drive: { fileId: "1Olf03Xd2WnAUyzNbFisiBObFyW-I3wP-", title: "Plush Keychain Poster Prompt.pdf", modifiedTime: "2026-07-03T11:33:02.295Z" },
    },
    {
      id: "drive-premium-car-poster",
      title: "프리미엄 자동차 컬렉터 포스터",
      en: "Premium Automotive Poster",
      cat: "image",
      type: "drive",
      summary: "전설적인 자동차 한 대를 3/4 측면으로 크게 두고 제원 타이포그래피·설계도 배경을 얹은 고급 잡지풍 컬렉터 포스터.",
      when: "자동차 굿즈 포스터, 차량 소개 카드뉴스, 방 꾸미기 아트.",
      prompt: `Create an epic premium automotive poster featuring {{차량_예_a_legendary_red_1990s_Italian_supercar}} — one of the most iconic performance cars of its era. Place the car as the heroic central subject in a dramatic three-quarter side profile, visually dominant and impossible to ignore. Show the full beauty of the vehicle: {{차량_특징_예_aggressive_wedge-shaped_stance,_pop-up_headlights,_large_rear_wing,_wide_air_vents}}, classic era proportions, deep-dish performance wheels, and raw motorsport-inspired design language.

Color: gloss {{도장색_예_racing_red}} paint with ultra-detailed reflections and authentic carbon/Kevlar textures.

Add bold premium typography featuring: "{{제조사_표기_예_MAKER}}" "{{모델명_예_MODEL}}" {{제원_예_478_HP_·_0–100_km/h_in_4.1s_·_324_km/h_top_speed_·_twin-turbo_V8}}. Integrate the typography elegantly using ultra-modern editorial automotive design.

Include subtle heritage-inspired background graphics: faded engineering blueprints, vintage motorsport overlays, aerodynamic sketch lines, racetrack map silhouettes, era automotive magazine textures, speed streak graphics, collector-poster design elements, subtle {{국가_예_Italian}} racing heritage visuals.

Use bright premium colors with a strong {{도장색_예_racing_red}} palette, soft warm highlights, cream-white graphic areas, and cinematic contrast. Avoid dark black-heavy backgrounds.

Lighting: high-end studio lighting mixed with cinematic sunset reflections, glossy paint finish, sharp highlights, ultra-realistic reflections across the bodywork.
Style: luxury automotive advertisement meets collector-wall poster aesthetic, modern graphic design mixed with nostalgic era supercar energy.
Mood: raw, legendary, timeless, analog performance perfection.
Composition: clean premium layout, visually powerful centerpiece, high-end magazine-quality poster design, ultra-detailed 8K realism.`,
      tip: "원본은 실제 차종 8가지(세단·슈퍼카·GT 등) 버전이었는데 차량·특징·색·제원·국가를 빈칸으로 합쳤다. 실제 차종을 적으면 그 차의 형태를 잘 따라 그리지만, 엠블럼·상표가 들어간 이미지는 개인 감상용으로만 쓰는 것이 안전하다. 제원은 실제 수치를 확인해 넣는다.",
      tags: ["이미지", "자동차", "포스터", "타이포그래피", "광고"],
      sources: [{ name: "내 드라이브: Premium Automotive Poster Prompt.pdf", url: "https://drive.google.com/file/d/1JzMGKnxG-u9B1EtpxDGX19zuDhypmkZX/view" }],
      drive: { fileId: "1JzMGKnxG-u9B1EtpxDGX19zuDhypmkZX", title: "Premium Automotive Poster Prompt.pdf", modifiedTime: "2026-05-27T09:45:02.700Z" },
    },
    {
      id: "drive-coffee-world-poster",
      title: "커피 한 잔 속 세계 광고 포스터",
      en: "Premium Commercial Poster — Your Coffee Is a World",
      cat: "image",
      type: "drive",
      summary: "모델이 내민 커피컵 안에 숲·폭포·커피 강이 있는 작은 세계가 펼쳐지는 초현실 프리미엄 카페 광고 포스터 (4:5).",
      when: "카페·음료 브랜드 SNS 광고, 신메뉴 캠페인 시안.",
      prompt: `4:5 vertical premium commercial poster, ultra high resolution, 8K, surreal realism mixed with luxury advertising aesthetics.

CORE IDEA: "YOUR COFFEE IS A WORLD."

BACKGROUND: large rounded rectangle backdrop in deep {{브랜드_색_예_forest_green}} with subtle gradients and soft studio lighting. Clean premium editorial composition with minimal grain texture and soft atmospheric depth.

TYPOGRAPHY: "{{브랜드명_예_YOUR CAFE}}" — huge bold cropped typography layered behind the subject, modern sans serif, deep {{브랜드_색_예_forest_green}} / near-black tone, partially hidden by the subject for a premium fashion-poster look.

SUBJECT: young stylish adult holding a {{브랜드명_예_YOUR CAFE}} coffee cup toward the camera with strong foreground perspective. Calm confident expression with slight curiosity. Contemporary streetwear in neutral earthy tones. Cinematic shallow depth of field.

PRODUCT + SURREAL ELEMENT: the cup becomes the center of an entire miniature fantasy ecosystem. Inside the cup: a lush miniature forest, a tiny waterfall of flowing coffee, mist rising upward, small glowing lights hidden between trees, a coffee river flowing through the landscape. Steam from the coffee transforms into soft clouds above the subject's head, blending into the atmosphere.

GRAPHIC ELEMENTS: floating sparkle icons ✦, soft cinematic fog layers, floating coffee beans and leaves, subtle glowing particles, minimal premium UI-style overlays, soft reflections and glossy highlights.

TEXT SYSTEM:
TOP PILL: "{{브랜드명_예_YOUR CAFE}}"
SMALL HEADER: "{{메뉴_이름_예_Signature_Roast}}"
CENTER EDITORIAL TEXT: "YOUR COFFEE IS A WORLD."
BODY COPY: "Crafted for moments of focus, warmth, and imagination. Every cup feels like an escape into your own perfect atmosphere."
BOTTOM FEATURE STRIP: Ethically Sourced · Fresh Brewed · Rich Aroma · Crafted Daily

COLOR PALETTE: deep {{브랜드_색_예_forest_green}}, cream white, warm coffee brown, subtle gold highlights.
LIGHTING: soft premium studio lighting, cinematic highlights, realistic reflections on the cup, atmospheric glow, gentle contrast.
CAMERA: 50mm lens look, slightly low angle, strong foreground emphasis on the cup.
MOOD: warm, premium, dreamlike, comforting, modern coffee lifestyle.
STYLE KEYWORDS: surreal commercial poster, premium coffee campaign, cinematic realism, fantasy coffee world, modern editorial layout, luxury café branding, atmospheric advertising, ultra-detailed textures.`,
      tip: "원본은 실제 커피 체인 8곳 버전(색만 다름)이라 브랜드명·브랜드 색을 빈칸으로 합쳤다. 원본의 깨진 이모지 머리표는 지웠다. 문구(본문·하단 띠)도 내 가게에 맞게 바꿔 쓴다. 'ChatGPT Image 2.0 Poster Prompts.pdf'에도 같은 프롬프트가 있어 그쪽 카드(컵 속 미니어처 세계 커피 광고)는 이 카드로 합쳤다 (메뉴 이름 빈칸을 가져옴). 내 가게 컵 사진을 함께 올리면 컵 디자인이 유지된다.",
      tags: ["이미지", "광고", "커피", "초현실", "포스터"],
      sources: [{ name: "내 드라이브: Premium Commercial Poster Prompt.pdf", url: "https://drive.google.com/file/d/17WVpBcmvP2oYOPSAAwF9vBygNR771a5w/view" }],
      drive: { fileId: "17WVpBcmvP2oYOPSAAwF9vBygNR771a5w", title: "Premium Commercial Poster Prompt.pdf", modifiedTime: "2026-05-24T21:11:03.484Z" },
    },
    {
      id: "drive-frozen-product-monument",
      title: "얼음 속 거대 제품 CGI",
      en: "Product CGI — Arctic Monument",
      cat: "image",
      type: "drive",
      summary: "내 제품이 북극 빙원 위에 기념비처럼 거대하게 서서 얼음에 반쯤 갇힌 장면. 설상차와 연구원으로 크기를 강조한 CGI 광고 사진.",
      when: "음료·제품 시즌 광고(시원함 강조), 임팩트 있는 SNS 썸네일.",
      prompt: `Hyper-realistic cinematic 8K photograph, low-angle wide perspective. A massive version of the product from the reference image stands vertically like an arctic monument, partially frozen inside thick blue ice and snow. Frost covers the textured surface, icicles form along the logo and edges, snow fills the openings. A snowcat vehicle and scientists in red parkas at its base emphasize the enormous scale. Overcast arctic daylight, HDR, ultra-detailed frozen textures, cinematic realism. Aspect ratio 2:3.`,
      tip: "제품 사진을 함께 올린다. 원본은 캔 음료 기준(풀탭 구멍에 눈)이라 어떤 제품에도 맞게 'openings'로 일반화했다. Midjourney에서는 끝에 --ar 2:3 을 붙인다.",
      tags: ["이미지", "제품 사진", "CGI", "광고", "참고 사진"],
      sources: [{ name: "내 드라이브: Product Cgi Poster Prompt.pdf", url: "https://drive.google.com/file/d/12QuxkI1sp_CkVpZZk-r1UEKH7uQ5bjoH/view" }],
      drive: { fileId: "12QuxkI1sp_CkVpZZk-r1UEKH7uQ5bjoH", title: "Product Cgi Poster Prompt.pdf", modifiedTime: "2026-07-25T23:46:28.550Z" },
    },
    {
      id: "drive-ecommerce-hero-carousel",
      title: "쇼핑몰 상세 대표 이미지 (1:1 캐러셀)",
      en: "Product Grid — DTC Ecommerce Hero",
      cat: "image",
      type: "drive",
      summary: "브랜드·제품·타깃 고객·변화(효과)를 채우면, 제품보다 '고객이 얻는 결과'를 보여주는 1:1 쇼핑몰 대표 이미지 세트를 만든다.",
      when: "자사몰·스마트스토어 상세 대표 이미지, 상품 캐러셀 여러 장을 같은 톤으로.",
      prompt: `Create a premium, ultra high-definition DTC ecommerce hero image for {{브랜드명_예_Lumen}}'s {{제품명_예_Vitamin_C_Serum}}.

Product category: {{카테고리_예_Skincare}}
Target customer: {{타깃_고객_예_women_25–35}}
Brand aesthetic: {{브랜드_분위기_예_clean_minimalist}}
Brand color palette: {{브랜드_색_예_ivory,_gold_and_sage_green}}
Core customer transformation: {{고객이_얻는_변화_예_glowing,_even_skin_tone_—_visibly_younger-looking_in_4_weeks}}
Scene / setting: {{장면_예_marble_bathroom_counter,_soft_morning_light,_linen_towel_nearby}}
Number of carousel images: {{이미지_수_예_6}}

The image should feel like a high-converting product page hero used by elite modern ecommerce brands. Focus on the OUTCOME and transformation the target customer desires — not just the product itself. The product must be the clear focal point: beautifully lit, highly detailed, realistic, and naturally integrated into the scene. All visual language should feel native to the brand world.

Style requirements:
— Premium aesthetic consistent with the brand identity
— Clean, intentional composition with strong visual hierarchy
— Cinematic, flattering lighting drawing from the brand color palette
— Soft natural shadows and realistic textures
— High contrast, ultra sharp focus with shallow depth of field
— Mobile-first composition — all key elements centered for safe cropping
— Minimal clutter, single clear focal point
— Aspirational lifestyle vibe, high-end advertising photography quality

The image must instantly communicate: 1. what the product is, 2. why the target customer wants it, 3. the transformation.

Include: a realistic person matching the target customer interacting naturally with the product if contextually appropriate; genuine emotion; props and scene details that reinforce the brand story.

Avoid: generic stock-photo look, busy backgrounds, fake-looking AI hands or faces, multiple competing focal points, overdesigned or cluttered scenes.

Carousel specifications: exact 1:1 square, 2000×2000 px; a consistent set of images with identical dimensions, lighting, framing and realism; key elements centered for mobile cropping; product recognizable at thumbnail size; sharp enough for zoom on the product page.

Output: photorealistic premium ecommerce campaign image, 8K quality, conversion-focused.`,
      tip: "원본의 [대괄호] 칸을 빈칸으로 바꿨고, 특정 쇼핑몰 플랫폼 이름은 '상품 페이지'로 일반화했다. 한 장씩 만들 때 같은 프롬프트에 '이미지 2: 사용 장면, 이미지 3: 성분 클로즈업'처럼 컷 설명을 덧붙이면 세트 톤이 유지된다.",
      tags: ["이미지", "쇼핑몰", "제품 사진", "광고", "마케팅"],
      sources: [{ name: "내 드라이브: Product Grid Poster Prompt.pdf", url: "https://drive.google.com/file/d/1bvEs_amdTUkchIJO4GBoFKDbrjzO6a4w/view" }],
      drive: { fileId: "1bvEs_amdTUkchIJO4GBoFKDbrjzO6a4w", title: "Product Grid Poster Prompt.pdf", modifiedTime: "2026-05-28T12:11:12.996Z" },
    },
    {
      id: "drive-city-collage-travel-poster",
      title: "도시 콜라주 여행 포스터",
      en: "City Premium Collage Travel Poster",
      cat: "image",
      type: "drive",
      summary: "도시 랜드마크 3~4개를 흑백 오려붙이기 사진과 바우하우스·스위스 스타일 도형으로 겹친 빈티지-모던 콜라주 여행 포스터 (3:4).",
      when: "여행 기념 포스터, 도시 소개 콘텐츠, 인테리어 액자 아트.",
      prompt: `Create a premium surreal collage-style travel poster of {{도시_예_Seoul}}, combining vintage travel advertising, mid-century editorial collage art, Bauhaus-inspired design, Swiss poster layouts, and contemporary luxury print aesthetics.

FORMAT LOCK: vertical 3:4 poster composition, gallery-quality print design. Do not generate square, landscape, or cropped compositions.

CITY DNA: represent the identity of the city through its most iconic landmarks, architecture, cultural references, transportation, skyline, and natural surroundings. The city should be immediately recognizable.

MAIN COMPOSITION: feature these iconic landmarks: {{랜드마크_예_Gyeongbokgung_Palace,_N_Seoul_Tower,_Dongdaemun_Design_Plaza,_Han_River_bridges}}. Arrange them in a layered collage with mixed scales — some oversized, others small supporting elements — overlapping naturally, with a floating editorial hierarchy and strong balance. Let selected landmarks extend beyond the frame.

COLLAGE STYLE: vintage-modern, editorial magazine composition, mixed-media cut-paper photography, minimalist surrealism, luxury museum-poster aesthetic. Intentionally designed, not randomly assembled.

LANDMARK TREATMENT: black-and-white cutout photography with selective color accents, sharp cutout edges, partially cropped buildings for tension, architecture merged with abstract geometric graphics.

GRAPHIC ELEMENTS: geometric circles, rectangles, minimal lines, editorial grids, cross marks, paper tears, halftone textures, ink scribbles, dotted patterns, stamp marks, hand-drawn symbols, travel-document details, abstract shadow shapes — supporting, never overpowering the landmarks.

COLOR: warm beige or off-white paper background, limited intentional palette, muted vintage tones with selective saturated accents, screenprint-inspired color, bold geometric color blocks (retro reds, blues, yellows, greens, oranges used sparingly).

TEXTURE: matte paper, subtle film grain, vintage print imperfections, soft collage shadows, paper layering depth. Avoid glossy digital rendering.

COMPOSITION: clean editorial balance, large negative space, asymmetrical layered depth, gallery-poster feeling.

LOCAL DETAILS: integrate subtle local details as discovered travel artifacts: {{지역_소품_예_hanok_roof_tiles,_subway_line_map,_taegeuk_pattern,_street_food_cart}} — plus vintage tickets, postmarks, travel stamps, handwritten notes, minimal typography fragments.

OUTPUT: luxury museum-quality collage travel poster, Bauhaus and Swiss design influence, ultra-detailed 3:4 vertical print.`,
      tip: "원본은 이스탄불 예시였는데 서울 예시로 바꿨다. 랜드마크는 3~4개가 가장 균형이 좋다. 반복 문장을 줄였고 요소는 모두 남겼다.",
      tags: ["이미지", "여행", "콜라주", "포스터", "빈티지"],
      sources: [{ name: "내 드라이브: Prompt11.pdf", url: "https://drive.google.com/file/d/1i8JXganRaC7JjywruHMOurdONAtnyWOG/view" }],
      drive: { fileId: "1i8JXganRaC7JjywruHMOurdONAtnyWOG", title: "Prompt11.pdf", modifiedTime: "2026-06-11T06:29:39.408Z" },
    },
    {
      id: "drive-fan-sketchbook-chaos",
      title: "덕질 팬아트 스케치북 페이지",
      en: "Obsessed Fan Sketchbook Page",
      cat: "image",
      type: "drive",
      summary: "한 캐릭터를 전신·치비·표정·손·소품 클로즈업으로 빽빽하게 채운, 팬이 몰입해 그린 듯한 혼돈의 스케치북 페이지. 글자 언어 지정 가능.",
      when: "좋아하는 캐릭터·내 오리지널 캐릭터 팬아트, 굿즈용 일러스트.",
      prompt: `SETTINGS
Character / name: {{캐릭터_예_my_original_character_Mina}}
Outfit color / palette: {{의상_색_예_warm_beige,_chocolate_brown,_gold_accents}}
Text language: {{글자_언어_예_Korean}}
Use the settings above for the entire prompt.

Draw the selected character as if an obsessed fan artist filled an entire sketchbook page with chaotic fandom energy: overlapping full-body poses, tiny chibi doodles, exaggerated facial expressions, random close-ups of hands, eyes, accessories, shoes, hair and outfit details, and expressive character moments.

FORMAT LOCK: white background, full sketchbook page. No grid, no clean layout, no structured panels, no empty poster-style composition. The page should feel completely filled with creative chaos.

CHARACTER IDENTITY: the character must be clearly recognizable — preserve key facial features, hairstyle, silhouette, personality and signature styling. Do not make the character generic.

FASHION: aesthetic layered outfits in the selected palette, trendy combinations, expressive accessories, modern Pinterest-inspired styling consistent with the character's personality.

DECORATIONS: flowers, foliage, stars, stickers, hearts, sparks, graffiti details, small handwritten notes, fun fandom symbols — all naturally drawn into the page.

ART STYLE: rough pencil sketches mixed with clean line art, colorful marker rendering, expressive brush strokes, anime-inspired doodles, ultra-detailed 2D illustration, stylish creative chaos.

TYPOGRAPHY: all visible text, notes and labels must be written only in the selected text language, clean, readable and grammatically correct. No broken letters, no random text.

NEGATIVE: grid layouts, clean comic panels, empty composition, boring poses, generic design, unreadable text, wrong language, distorted anatomy, extra limbs, low-quality scribbles, watermark, logo, blurry details, flat colors, overly polished vector art.`,
      tip: "원본 예시는 실존 배우 이름이었는데 오리지널 캐릭터 예시로 바꿨다. 캐릭터 그림을 함께 올리면 일관성이 훨씬 좋아진다. 한글 손글씨는 모델에 따라 깨질 수 있으니 짧은 단어 위주로 둔다.",
      tags: ["이미지", "팬아트", "스케치북", "캐릭터", "일러스트"],
      sources: [{ name: "내 드라이브: Prompt12.pdf", url: "https://drive.google.com/file/d/1wUfgQrfGUECKuiwQASHlYwLigKhYQYGi/view" }],
      drive: { fileId: "1wUfgQrfGUECKuiwQASHlYwLigKhYQYGi", title: "Prompt12.pdf", modifiedTime: "2026-06-11T06:28:57.067Z" },
    },
    {
      id: "drive-3d-caricature-upper-body",
      title: "3D 캐리커처 상반신 캐릭터",
      en: "Premium Stylized 3D Caricature",
      cat: "image",
      type: "drive",
      summary: "내 얼굴을 그대로 유지한 채 큰 머리·긴 목·큰 눈의 디자이너 토이풍 3D 캐리커처로. 받침대 없는 상반신 스튜디오 렌더.",
      when: "SNS 프로필, 3D 아바타, 캐릭터 굿즈 시안.",
      prompt: `Create a premium stylized 3D caricature character based on the uploaded reference image.

IDENTITY LOCK: use the uploaded image as the exact identity source. Preserve facial structure, skin tone, eye shape, nose, lips, hairstyle, hair color, age appearance and all recognizable features. The character must remain immediately recognizable. Do not beautify, redesign or reinterpret the person's identity.

CHARACTER DESIGN: oversized head, smaller full upper body, slightly elongated neck, large expressive eyes with soft eyelids, fuller stylized lips, subtle facial asymmetry for personality. Human-inspired but intentionally exaggerated, premium designer-toy style.

BODY & COMPOSITION: head to upper body or half-body, with visible torso, shoulders, arms and clothing, naturally connected below the neck — a standing stylized person, not a statue. No bust sculpture, no floating head, no pedestal, stand, platform, circular base or any object under the body.

SURFACE: ultra-clean skin, smooth premium material finish, refined facial detailing, collectible-quality craftsmanship. No skin noise, freckles, dirt, grain or scratches.

EXPRESSION: relaxed, confident, subtle personality, soft natural emotion. Avoid exaggerated cartoon expressions or extreme smiling.

LIGHTING: soft balanced studio lighting, clean shadow transitions, even exposure.
BACKGROUND: simple neutral gray or warm off-white studio backdrop, no distractions.

OUTPUT: premium stylized 3D caricature, full upper-body render, designer-toy aesthetic without a base, hyper-realistic materials, sharp focus, ultra-high resolution.

NEGATIVE: pedestal, base, bust statue, cut-off torso, floating head, cartoon or anime style, toy-store look, distorted anatomy, blurry details, exaggerated expressions, text, logos, watermark, low resolution, CGI artifacts, overexposed lighting, busy backgrounds.`,
      tip: "정면에 가까운 선명한 얼굴 사진 1장을 올린다. 결과가 흉상 조각처럼 나오면 '받침대 금지' 문장이 핵심이니 지우지 않는다.",
      tags: ["이미지", "3D", "캐리커처", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt13.pdf", url: "https://drive.google.com/file/d/1TzS8s9DAVj-H7AbqFOaJAsmDUzYI4Fdp/view" }],
      drive: { fileId: "1TzS8s9DAVj-H7AbqFOaJAsmDUzYI4Fdp", title: "Prompt13.pdf", modifiedTime: "2026-06-11T06:28:29.353Z" },
    },
    {
      id: "drive-brick-minifigure-group",
      title: "사진 속 모두를 블록 미니피규어로",
      en: "Brick Minifigure Group",
      cat: "image",
      type: "drive",
      summary: "사진 속 사람 수 그대로, 머리 모양·옷·키 차이·관계를 살려 조립 블록 장난감 미니피규어로 바꾼 흰 배경 제품 사진.",
      when: "커플·가족·팀 사진 굿즈, 기념일 선물 이미지.",
      prompt: `Transform every visible person in the uploaded image into realistic brick-toy minifigures (classic interlocking-brick toy style) while preserving each person's recognizable identity, hairstyle, outfit, colors, accessories, relative height, pose, and relationship to each other.

FORMAT LOCK: vertical 3:4, full-body product composition, every figure fully visible head to toe. No square, landscape, close-up, cropped or half-body compositions.

PERSON COUNT LOCK: detect all visible people. Create exactly one separate minifigure per person — do not remove, merge, ignore, duplicate or replace anyone.

REFERENCE LOCK: preserve each person's facial identity as much as the simplified style allows, hairstyle and hair color as molded plastic hairpieces, facial expression, clothing colors and patterns, accessories and styling. Do not create generic figures or invent new accessories.

CLOTHING DETAIL: recreate each outfit as printed torso and leg graphics with clean toy-style linework — color palette, layering, collars, sleeves, jackets, pants or skirts, shoes, seams, buttons, zippers, belts, jewelry, bags, glasses, hats. Do not simplify so much that the original styling is lost.

GROUP COMPOSITION: keep relative height differences, pose direction and body language; arrange the figures naturally together, centered.

MINIFIGURE STRUCTURE: cylindrical heads with simplified printed faces, block-shaped torsos, standard arms, curved hands, short legs, custom molded hairpieces; {{머리_색_예_classic_yellow_heads}}.

MATERIAL: realistic molded plastic, subtle glossy finish, fine molded seams, clean toy-surface reflections; clothing as printed graphics, not real fabric.

BACKGROUND: pure clean white studio product setup, no props, no scenery, no clutter.
LIGHTING: soft diffused studio light, subtle shadows beneath the figures, crisp detail.

OUTPUT: photorealistic custom brick-toy minifigures of every person in the photo, photographed as a premium collectible toy product. No real brand logos.`,
      tip: "원본은 특정 블록 장난감 상표 이름을 썼는데 '조립 블록 장난감 스타일'로 일반화했다. 머리 색은 classic yellow heads 또는 realistic skin-tone heads 중에서 고른다. 사람이 많을수록 얼굴이 단순해지니 4명 이하 사진이 좋다.",
      tags: ["이미지", "피규어", "장난감", "단체 사진", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt19.pdf", url: "https://drive.google.com/file/d/1mI5dDtwXQT7-TeazPJgE_bTWDbBgUXW8/view" }],
      drive: { fileId: "1mI5dDtwXQT7-TeazPJgE_bTWDbBgUXW8", title: "Prompt19.pdf", modifiedTime: "2026-06-11T06:27:36.431Z" },
    },

    /* ── 2026-12-02 묶음 9 ── */
    {
      id: "drive-toddler-crayon-drawing",
      title: "세 살 아이 크레용 그림으로",
      en: "Toddler Crayon Drawing",
      cat: "image",
      type: "drive",
      summary: "사진을 3~4살 아이가 그린 듯 삐뚤빼뚤하고 엉성한 크레용 그림으로. 원본 구도와 대상은 어렴풋이 알아볼 정도로만 남긴다.",
      when: "웃긴 SNS 게시물, 반려동물·가족사진 재미 버전, 밈.",
      prompt: `Transform the uploaded image into a funny childish crayon drawing that looks like it was made by a very young child around 3 to 4 years old.

REFERENCE: keep the basic idea, main subject, pose, composition and important recognizable elements, but only in a simple, naive, childlike way. Do not make it accurate, polished, realistic or professionally illustrated.

CHILD DRAWING STYLE: silly, clumsy, awkward, uneven and adorably bad. Rough crayon strokes, scribbly outlines, wobbly shapes, random line pressure, imperfect coloring, messy fill areas, childlike color choices. Lines are never straight, clean or controlled.

FORMS: heavily simplified subject, incorrect proportions, oversized or tiny body parts, uneven eyes, crooked shapes, stick-like limbs when suitable, naive facial features — as if a toddler tried to draw what they saw but only vaguely understood it.

COLOR & TEXTURE: simple crayon colors, visible waxy texture, coloring outside the lines, flat colors. No realistic shading, gradients, polished lighting or adult-level color harmony.

COMPOSITION: original layout roughly recognizable, placement slightly random and imperfect.

NEGATIVE: realistic proportions, accurate anatomy, clean line art, polished or professional cartoon style, detailed shading, smooth gradients, perfect symmetry, realistic lighting, digital painting, anime style.`,
      tip: "결과가 너무 잘 그려지면 'adorably bad', 'toddler' 표현을 한 번 더 강조한다. 아래 '크레용·색연필 혼합 초상'은 같은 재료로 잘 그린 버전이다.",
      tags: ["이미지", "크레용", "아이 그림", "재미", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt21.pdf", url: "https://drive.google.com/file/d/1lGPGsxh5wHSULUi0iuxnIma5gQQdW-9_/view" }],
      drive: { fileId: "1lGPGsxh5wHSULUi0iuxnIma5gQQdW-9_", title: "Prompt21.pdf", modifiedTime: "2026-06-11T06:27:09.400Z" },
    },
    {
      id: "drive-pastel-paper-city-poster",
      title: "파스텔 종이 콜라주 도시 포스터",
      en: "Pastel Paper-Collage City Poster",
      cat: "image",
      type: "drive",
      summary: "도시의 상징 탈것을 앞에, 대표 랜드마크를 뒤에 두고 넓은 하늘을 남긴 차분한 파스텔 종이 오려붙이기 여행 포스터 (3:4).",
      when: "여행 기념 액자, 도시 홍보 일러스트, 엽서·굿즈.",
      prompt: `Create a refined vertical travel-poster illustration of {{도시_예_Seoul}}.

CORE CONCEPT: a calm, elegant pastel paper-collage artwork combining {{상징_탈것_예_a_green_city_bus}} and {{대표_랜드마크_예_N_Seoul_Tower}} in one harmonious composition — a museum-quality travel poster, collectible souvenir print, handcrafted paper diorama.

FORMAT LOCK: vertical 3:4, gallery-quality print. No landscape, square, panoramic or cropped compositions.

COMPOSITION: large open sky about 35–45% of the frame, balanced negative space, clear foreground / midground / background separation, airy and never overcrowded.

STYLE: minimal pastel paper-cut collage, flat geometric color shapes, clean silhouettes, subtle 3D paper relief, visible paper grain, gentle paper shadows, matte gouache finish. No photorealism, CGI, glossy materials or excessive detail.

FOREGROUND: the vehicle as primary subject (about 25–35% of the frame), with a few tiny pedestrians, cyclists, flower planters, benches and street lamps.

MIDGROUND: simplified city made of {{지역_건축_예_hanok_rooftops_and_modern_towers}}, {{거리_풍경_예_tree-lined_boulevards}}, {{공원·물가_예_the_Han_River}}, {{문화_요소_예_street_food_stalls}}.

BACKGROUND: layered paper-cut silhouettes of the main landmark and {{보조_랜드마크_예_Gyeongbokgung_Palace,_Lotte_World_Tower,_Namsan}}, fading into soft atmospheric layers — simplified but instantly recognizable.

SKY: calm pastel sky, 2–5 paper clouds, small paper birds, generous breathing room.

COLORS: soft sky blue, warm cream, light beige, pale stone gray, muted sage, powder mint, dusty coral, soft peach, off-white. Accent color: {{강조색_예_dancheong_red}}.

LIGHTING: bright soft morning daylight, gentle shadows, warm optimistic mood.

TYPOGRAPHY (upper-left, elegant white geometric sans-serif, wide letter spacing):
{{도시_예_Seoul}}
{{현지어_이름_예_서울}} · {{영어_이름_예_Seoul}}
{{도시_문구_예_Where_Tradition_Meets_Tomorrow}}

NEGATIVE: photorealism, over-detailed architecture, heavy outlines, crowded scenes, readable ads, brand logos, watermarks, neon, cyberpunk, dark lighting, messy composition.`,
      tip: "원본은 파리 예시(메트로·에펠탑)였는데 서울 예시로 바꿨다. 탈것은 그 도시를 떠올리게 하는 것(트램, 케이블카, 수상버스)이 좋다. 현지어 글자가 깨지면 영어 이름만 남긴다.",
      tags: ["이미지", "여행", "종이 공예", "포스터", "파스텔"],
      sources: [{ name: "내 드라이브: Prompt22.pdf", url: "https://drive.google.com/file/d/13Ut3b5d05Kerx6nJCHcptggO8-m1gnFn/view" }],
      drive: { fileId: "13Ut3b5d05Kerx6nJCHcptggO8-m1gnFn", title: "Prompt22.pdf", modifiedTime: "2026-06-11T06:26:08.089Z" },
    },
    {
      id: "drive-crayon-pencil-portrait",
      title: "크레용·색연필 혼합 초상",
      en: "Crayon & Colored-Pencil Mixed Media",
      cat: "image",
      type: "drive",
      summary: "사진 구도·얼굴·옷을 그대로 둔 채 왁스 크레용과 색연필 거친 해칭으로 그린 갤러리풍 손그림 초상 (3:4).",
      when: "따뜻한 손그림 프로필, 선물용 초상화, 포스터.",
      prompt: `Transform the entire uploaded image into a raw crayon and colored-pencil mixed-media artwork while preserving the original composition, pose, framing, camera angle, subject placement, facial identity, clothing structure, hairstyle, background and overall layout.

FORMAT LOCK: vertical 3:4, the entire subject within frame with balanced margins, gallery-poster layout. No landscape, square, panoramic or cropped compositions.

STYLE: hand-drawn crayon and colored-pencil illustration, visible wax crayon texture, scribbled colored-pencil shading, loose expressive strokes, rough cross-hatching, paper grain, oil pastel smudges, raw unfinished sketch energy — childlike creativity mixed with professional art-school drawing.

COLOR PALETTE: {{색_조합_예_cobalt_blue,_cadmium_yellow,_vermilion_red,_burnt_orange,_warm_beige,_deep_graphite_accents}}.

PRESERVATION: same subject, pose, face direction, body proportions, clothing, background structure and aspect ratio. Do not redesign the person, change identity, replace the background or create a new composition.

OUTPUT: premium contemporary mixed-media portrait, gallery-style hand-drawn artwork on textured paper, museum-quality art print.

NEGATIVE: photorealism, clean digital painting, polished cartoon style, vector graphics, airbrush shading, plastic skin, changed identity, distorted face, text, watermark, logo, blurry details.`,
      tip: "원본 색 조합을 예시로 남겼다. 파스텔 계열(powder pink, mint, lavender)로 바꾸면 훨씬 부드러운 분위기가 된다.",
      tags: ["이미지", "크레용", "색연필", "초상화", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt23.pdf", url: "https://drive.google.com/file/d/1xhZDTkGJChvXkLuGnByjaHcmwoBXUnsW/view" }],
      drive: { fileId: "1xhZDTkGJChvXkLuGnByjaHcmwoBXUnsW", title: "Prompt23.pdf", modifiedTime: "2026-06-11T06:25:23.016Z" },
    },
    {
      id: "drive-absurd-claymation-world",
      title: "엉뚱한 클레이 애니메이션 세계",
      en: "Absurdist Claymation World",
      cat: "image",
      type: "drive",
      summary: "사진 구도를 정확히 유지한 채 사람·사물·배경 전부를 지문 자국 난 점토 인형으로. 툭 튀어나온 눈과 큰 이빨의 과장된 스톱모션 한 장면.",
      when: "웃긴 단체 사진 변환, 밈, 스톱모션 느낌의 썸네일.",
      prompt: `Transform the uploaded image into a highly detailed absurdist claymation world while preserving the exact original composition, spatial layout, object positioning, perspective, framing and scene structure.

FORMAT LOCK: preserve the original aspect ratio, composition, camera angle, object and subject placement. Do not crop, zoom, move, remove or redesign any major element.

CLAYMATION: convert the entire scene into a handcrafted stop-motion clay animation universe. Every person, object, animal, prop, building and environmental detail becomes sculpted plasticine. Nothing remains realistic.

CHARACTER DESIGN: extreme classic British stop-motion caricature style — wildly exaggerated features, bulging asymmetrical eyes, slightly cross-eyed expressions, massive toothy grins with oversized teeth and visible pink gums, large noses, expressive eyebrows, exaggerated cheeks. Everyone looks hilariously surprised, overexcited, awkward or absurdly enthusiastic.

BODY: long noodle-like rubbery limbs, slightly oversized heads, chunky hands, soft rounded forms, comically uneven proportions, natural clay deformation.

CLAY TEXTURE: heavy matte plasticine, visible thumbprints, finger impressions, fingernail scratches, soft seams, small dents, dust particles, tiny lint fibers. Nothing machine-made or perfectly clean.

GEOMETRY: no perfectly straight lines, perfect circles or perfect symmetry — subtle wobble everywhere, everything slightly wonky.

ENVIRONMENT: buildings, furniture, nature, roads and props all become hand-sculpted clay while keeping the original layout.

LIGHTING: professional stop-motion studio lighting, soft cinematic shadows, warm handcrafted atmosphere, realistic miniature photography feel.

OUTPUT: a frame from a big-budget stop-motion clay film — humorous, handcrafted, imperfect, highly tactile, 8K detail.`,
      tip: "원본은 특정 스튜디오 이름을 들어 스타일을 지정했는데 '고전 영국 스톱모션'으로 일반화했다. 같은 이름의 Prompt23 파일이 두 개라 이쪽은 클레이 버전이다.",
      tags: ["이미지", "클레이", "스톱모션", "재미", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt23.pdf (클레이)", url: "https://drive.google.com/file/d/1VQp3W4PqG5oVtY7UBFdceTzPyK8eGI37/view" }],
      drive: { fileId: "1VQp3W4PqG5oVtY7UBFdceTzPyK8eGI37", title: "Prompt23.pdf", modifiedTime: "2026-06-11T06:25:46.549Z" },
    },
    {
      id: "drive-miniature-chocolate-hug",
      title: "초콜릿 껴안은 미니 피규어",
      en: "Miniature Hugging Giant Chocolate",
      cat: "image",
      type: "drive",
      summary: "나를 닮은 손바닥만 한 수제 피규어가 거대한 초콜릿 바를 끌어안고 버티는데, 커다란 손가락이 이마를 톡 미는 귀여운 장면.",
      when: "재미있는 프로필, 발렌타인·간식 브랜드 SNS, 선물 이미지.",
      prompt: `Create a premium collectible 3D miniature version of the uploaded person, inspired by handcrafted storybook-animation figurines.

FORMAT LOCK: vertical 4:5, clean studio photography, centered, strong scale contrast between the miniature, a giant {{간식_예_chocolate_bar}} and a human finger.

IDENTITY LOCK: the uploaded image is the only identity source. Preserve facial structure, hairstyle, hair color, facial hair, skin tone and proportions — the miniature must clearly resemble the person.

MINIATURE DESIGN: cute handcrafted collectible figure, slightly oversized head, small soft body, realistic sculpted face, crystal-glass eyes, sculpted eyelids, defined nose, soft smile, premium artisan toy quality.

POSE & STORY: the miniature sits on the floor, leaning slightly back, hugging the giant {{간식_예_chocolate_bar}} with both hands. The treat is nearly as large as the miniature, with several bite marks already missing. The miniature looks proud, stubborn and slightly guilty — caught eating but refusing to let go. A giant realistic human finger gently touches its forehead, playfully trying to separate it from the treat.

DETAILS: small smudges around the mouth, cheeks and fingertips, a few tiny drops on the floor — cute, clean and controlled, never messy.

ENVIRONMENT: minimal neutral surface, soft natural daylight, clean studio atmosphere.

STYLE: premium handcrafted collectible, heartwarming storybook charm, ultra-detailed sculpting, realistic miniature photography, 8K.

NEGATIVE: excessive caricature, distorted features, flat printed faces, lifeless eyes, messy stains, hidden treat, lost resemblance, deformed hands, duplicate characters, text, watermark, cluttered background.`,
      tip: "원본은 특정 애니메이션 스튜디오풍을 지정했는데 '동화풍 수제 피규어'로 일반화했다. 간식을 바꿔(마카롱, 도넛, 수박 조각) 계절 버전을 만들 수 있다.",
      tags: ["이미지", "피규어", "미니어처", "귀여움", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt24.pdf", url: "https://drive.google.com/file/d/1hIOpuee7BlNa_rIDfUBKKLUo3RPuMIPh/view" }],
      drive: { fileId: "1hIOpuee7BlNa_rIDfUBKKLUo3RPuMIPh", title: "Prompt24.pdf", modifiedTime: "2026-06-11T06:24:17.857Z" },
    },
    {
      id: "drive-ink-eyebar-magazine",
      title: "잉크 초상 + 눈가림 색띠 매거진",
      en: "Ink Portrait with Translucent Eye Bar",
      cat: "image",
      type: "drive",
      summary: "빽빽한 신문 활자 배경 위 흑백 펜화 초상, 눈 위에만 반투명 색 띠를 비스듬히 얹은 아방가르드 잡지 표지 (4:5).",
      when: "강렬한 인물 소개 포스터, 인터뷰 기사 표지, 프로필 아트.",
      prompt: `SETTINGS
Name: {{이름_예_ALEX_KIM}}
Expression: {{표정_예_cold_and_intense}}
Hair / facial hair: {{머리·수염_예_slicked-back_silver_hair,_clean-shaven}}
Black clothing: {{검은_옷_예_solid_black_turtleneck}}
Highlight color: {{강조색_예_translucent_crimson_red}}
Subtitle: {{부제_예_THE_CINEMA_GEEK}}

Create a premium editorial mixed-media magazine poster featuring the person from the uploaded photo as a centered shoulder-up portrait, staring directly into the lens with the expression above.

FORMAT: vertical 4:5. Black clothing extends to the absolute bottom edge. Large bold title at the bottom. Clean vintage magazine-cover layout.

PORTRAIT: the person has the hair / facial hair above and wears the black clothing above. High-contrast black ink illustration, realistic facial structure, crisp linework, dense cross-hatching, retro stippling, sharp editorial shadows.

EYE HIGHLIGHT: a slightly tilted translucent bar in the highlight color strictly across the eyes — see-through like vellum with a multiply blend, so eyes, ink lines and background text remain visible. Subtle halftone dots and imperfect screen-print edges.

BACKGROUND: cold ivory aged paper (not yellow, beige or sepia) filled with dense tiny black editorial text columns in a justified newspaper grid, with a cutout of negative space around the head and shoulders. Subtle registration marks, small barcode, serial number, crop marks, color test strip.

TYPOGRAPHY: over the black clothing at the bottom, a huge bold white uppercase title with the name, and below it a smaller widely spaced white subtitle. Heavy geometric sans-serif, clean and readable.

PRINT TEXTURE: slight paper grain, light archive wear, subtle creases, small ink imperfections, crisp black-and-white contrast.

NEGATIVE: yellow or sepia paper, muddy colors, opaque eye bar, hidden eyes, messy or unreadable text, photorealism, cartoon style, glossy CGI, distorted face, watermark.`,
      tip: "원본은 실존 배우 이름으로 그리는 방식이었는데 업로드 사진 기준으로 바꿨다. 강조색은 반드시 'translucent'를 붙여야 눈이 가려지지 않는다.",
      tags: ["이미지", "잡지 표지", "펜화", "포스터", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt32.pdf", url: "https://drive.google.com/file/d/1d3XHmUK13nTBIk7KFp22uDT5mDCt6WMS/view" }],
      drive: { fileId: "1d3XHmUK13nTBIk7KFp22uDT5mDCt6WMS", title: "Prompt32.pdf", modifiedTime: "2026-06-14T09:55:43.240Z" },
    },
    {
      id: "drive-mirror-crew-selfie",
      title: "오리지널 캐릭터 단체 거울 셀카",
      en: "Original Crew Mirror Selfie",
      cat: "image",
      type: "drive",
      summary: "새로 만든 3D 애니메이션 캐릭터 무리가 욕실 거울 앞에 꽉 끼어 플래시 셀카를 찍는 장면. 테마(우주·판타지·정글·밴드)만 바꿔 쓴다.",
      when: "팀·동아리 캐릭터 단체 이미지, 굿즈 일러스트, 재미있는 배경화면.",
      prompt: `High-quality stylized 3D CGI animated render, vertical 3:4 composition. A completely original group of {{테마_예_space-themed}} animated characters takes a chaotic, joyful bathroom mirror selfie inside {{장소_예_a_tiny_futuristic_spaceship_bathroom}}.

The central character, {{주인공_예_an_original_young_explorer_in_an_orange_flight_jacket_with_messy_hair_and_a_confident_smile}}, holds a large vintage camera toward the mirror as the flash bursts. The rest of the crew is squeezed tightly into the frame: {{동료들_예_a_round_floating_robot_with_digital_eyes,_a_tall_blue_alien_with_glowing_freckles,_a_tiny_fluffy_moon_creature_by_the_sink,_a_reptile-like_engineer_holding_a_toothbrush,_a_cheerful_girl_with_colorful_braids_making_a_peace_sign}} — each with a unique signature expression, gesture or funny pose.

All characters, costumes, hairstyles, props and symbols must be completely original. Do not reference or resemble any existing movie, TV, game, comic, anime, band, celebrity or studio character. No famous costumes, logos or recognizable designs.

Crowded selfie energy: overlapping faces, playful chaos, expressive eyes, exaggerated but charming proportions, soft rounded features, polished cinematic 3D shading, highly detailed textures.

The mirror has realistic toothpaste splatters, water spots, fingerprints and subtle smudges. The reflection shows bold playful black lettering reading "{{문구_예_GALAXY_CREW}}".

The background is packed with themed props and funny easter eggs that reveal the characters' personalities: {{소품_예_floating_toothpaste,_magnetic_toothbrushes,_glowing_stickers,_star-shaped_soap}}.

Lighting: soft ambient bathroom light, themed accent lights, and a bright camera flash reflecting in the mirror with gentle specular highlights on glass, skin, eyes and props. Warm family-friendly color grading, smooth highlight rolloff, ultra-detailed 4K render, joyful mood, no watermark, no logos.`,
      tip: "원본은 기본·우주·판타지 성·정글 트리하우스·밴드 대기실 5가지 버전이었는데 테마·장소·인물·문구·소품을 빈칸으로 합쳤다. 예) 판타지: magical castle bathroom, 작은 용·버섯 머리 마법사, MAGIC CREW.",
      tags: ["이미지", "3D", "캐릭터", "단체", "셀카"],
      sources: [{ name: "내 드라이브: Prompt6.pdf", url: "https://drive.google.com/file/d/10ri4oK487gZegCqiVPDqKtvSjcARp0Nv/view" }],
      drive: { fileId: "10ri4oK487gZegCqiVPDqKtvSjcARp0Nv", title: "Prompt6.pdf", modifiedTime: "2026-06-11T06:24:53.345Z" },
    },
    {
      id: "drive-angel-wings-portrait",
      title: "흑백 천사 날개 초상",
      en: "Cinematic Angel Portrait",
      cat: "image",
      type: "drive",
      summary: "검은 배경 앞, 빛나는 거대한 흰 날개와 역광 림라이트를 두른 흑백 시네마틱 천사 초상 (2:3). 포즈·시선만 바꿔 여러 컷.",
      when: "분위기 있는 프로필, 앨범 커버, 판타지 포스터.",
      prompt: `Transform the uploaded person into a cinematic angel portrait with massive glowing white feathered wings behind them, {{포즈_예_facing_the_camera_with_a_calm,_emotional_expression}}. Preserve the subject's exact facial identity, facial structure, skin tone, hairstyle, body proportions and all recognizable features.

Styling: {{의상_예_simple_dark_editorial_clothing}}.

Deep black seamless background with dramatic heavenly backlighting and glowing rim light around the hair, face outline, shoulders, body edges and wing edges. Soft volumetric god rays from above.

Monochrome black-and-white luxury editorial look, soft skin texture, divine celestial atmosphere, ultra-realistic feather details, cinematic shadows, soft bloom, subtle film grain, shallow depth of field, dark fantasy movie-poster aesthetic. Vertical 2:3 composition.`,
      tip: "원본은 기본·남성·여성·옆모습·위를 올려다봄·아래로 시선 6가지였는데 포즈·의상을 빈칸으로 합쳤다. 포즈 예: in a dramatic side profile looking into the distance / head tilted upward toward divine light / soft downward gaze. 의상 예: slightly open black shirt / translucent white off-shoulder dress.",
      tags: ["이미지", "흑백", "판타지", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Prompt9 ANGEL.pdf", url: "https://drive.google.com/file/d/1CGAirJmLFENLBQ6ZiTAaDKt7kLGlgLcp/view" }],
      drive: { fileId: "1CGAirJmLFENLBQ6ZiTAaDKt7kLGlgLcp", title: "Prompt9 ANGEL.pdf", modifiedTime: "2026-06-11T06:30:03.461Z" },
    },
    {
      id: "drive-adboard-character",
      title: "광고 레퍼런스 보드 ① 인물",
      en: "Six-Board System — Character Board",
      cat: "image",
      type: "drive",
      summary: "모델 사진 한 장으로 전신 5방향·표정 5개·뷰티 클로즈업·의상 플랫레이·조명 4종·색상표를 한 장에 담은 광고용 인물 레퍼런스 보드.",
      when: "AI 영상 광고에서 모델 얼굴이 컷마다 달라지는 문제를 막을 때 (영상 모델에 기준 이미지로 투입).",
      prompt: `Create a single high-resolution, densely packed character reference sheet titled "CHARACTER BOARD" using the attached photo of the model as the single source of truth for face, hair, body proportions, makeup and styling. The same model must appear in every panel — same age, same features, same campaign look. Outfit identical to the attached photo across all panels. All on-image labels in ENGLISH.

Editorial fashion-reference board layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, high-end campaign / lookbook UI. Organized but not rigid — the hero shot, metadata and panels may shift naturally while staying readable, balanced and premium. Adapts cleanly to any aspect ratio.

Include a large hero portrait or full-length campaign shot with a metadata block:
NAME · AGE · BUILD · HEIGHT · HAIR · EYES · SKIN TONE
CAMPAIGN / LOOK NAME · SEASON · DESIGNER / STYLE
OUTFIT: (exact pieces from the attached photo)
MOOD / ENERGY: {{분위기_예_cool,_confident}}
PURPOSE: {{용도_예_campaign_launch}}

PANEL 01 — VIEWS (5 full-body poses, identical outfit and lighting): FRONT · 3/4 LEFT · SIDE · BACK · 3/4 RIGHT.
PANEL 02 — EXPRESSIONS (5 face shots): NEUTRAL EDITORIAL · SOFT SMILE · INTENSE · DOWNCAST GLANCE · LAUGHING.
PANEL 03 — BEAUTY DETAILS (4 macros): EYES & MAKEUP · LIPS · SKIN FINISH · HAIR TEXTURE.
PANEL 04 — OUTFIT FLAT-LAYS (5 on dark background): top · bottom · outer layer · footwear · main accessory.
PANEL 05 — LIGHTING / MOOD (4 same-pose portraits): EDITORIAL DAYLIGHT · GOLDEN HOUR · STUDIO RING-LIGHT · MOODY BACKLIT.
PANEL 06 — COLOR PALETTE: 6 swatches with HEX codes from outfit and skin tones.

Bottom caption: "Use this character board as a visual reference for consistent depiction of the model across all generations." Bottom-right tags: STYLE · Editorial · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent face in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "6장 보드 시스템 중 하나: 인물·제품·B롤·스토리·장소·마스코트 보드를 이미지 모델로 만들고, 그 보드를 영상 모델에 기준 이미지로 넣는다. 인물+제품+장소 3장을 함께 넣는 것이 원본 작성자의 기본 조합. 보드의 PURPOSE와 영상 프롬프트 목적을 맞추고, 색상표 패널은 빼지 않는다.",
      tags: ["이미지", "레퍼런스 보드", "광고", "영상 제작", "참고 사진"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },
    {
      id: "drive-adboard-product",
      title: "광고 레퍼런스 보드 ② 제품",
      en: "Six-Board System — Product Board",
      cat: "image",
      type: "drive",
      summary: "제품 사진 한 장으로 5각도 히어로 컷·패키지·사용 장면·소재 클로즈업·조명 4종·브랜드 색상표를 한 장에 담은 제품 레퍼런스 보드.",
      when: "AI 광고 영상에서 라벨·색·패키지가 컷마다 바뀌는 문제를 막을 때.",
      prompt: `Create a single high-resolution, densely packed product reference sheet titled "PRODUCT BOARD" using the attached photo of the product as the single source of truth for its design, materials, packaging, color, branding and detailing. The product must be identical across every panel — same item, same label, same finish. All on-image labels in ENGLISH.

Editorial product-advertising board layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, premium brand / campaign UI. Controlled but flexible arrangement, clean, legible and premium; adapts to any aspect ratio.

Include a prominent hero product shot (clean beauty studio angle) with a metadata block:
PRODUCT NAME · BRAND · CATEGORY · LAUNCH SEASON
MATERIAL · DIMENSIONS · WEIGHT
DESCRIPTION: (1–2 lines)
KEY MESSAGE / TAGLINE: {{태그라인_예_Light_that_lasts}}
TARGET AUDIENCE: {{타깃_예_urban_professionals_25–40}}
PRICE TIER: {{가격대_예_premium}}

PANEL 01 — HERO SHOTS (5 angles, identical lighting): FRONT · 3/4 · SIDE · TOP-DOWN · LIFESTYLE ANGLE.
PANEL 02 — PACKAGING (4 on dark background): OUTER BOX · LABEL / GRAPHICS · INSERT / SLEEVE · UNBOXING MOMENT.
PANEL 03 — IN-USE / LIFESTYLE (4): IN-HAND · ON-SURFACE IN CONTEXT · BEING USED · ENVIRONMENTAL CONTEXT.
PANEL 04 — DETAILS / MATERIAL (4 macros): finish · texture · branding mark · functional detail.
PANEL 05 — LIGHTING / MOOD (4 ad-style heroes): EDITORIAL SOFT · HARD DRAMATIC · LIFESTYLE NATURAL · NEON CAMPAIGN.
PANEL 06 — BRAND COLOR PALETTE: 6 swatches with HEX codes.

Bottom caption: "Use this product board as a visual reference for consistent depiction of the product across all generations." Bottom-right tags: STYLE · Premium · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent product in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "6장 보드 시스템 ②. 인물 보드·장소 보드와 함께 영상 모델에 넣으면 광고 전체의 제품 일관성이 유지된다. 보드를 한 번 만들어 두면 여러 광고 콘셉트에 재사용할 수 있다.",
      tags: ["이미지", "레퍼런스 보드", "제품 사진", "광고", "참고 사진"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },
    {
      id: "drive-adboard-broll",
      title: "광고 레퍼런스 보드 ③ B롤 동작",
      en: "Six-Board System — B-Roll Board",
      cat: "image",
      type: "drive",
      summary: "집기·열기·붓기·떨어뜨리기 등 제품이 움직이는 장면을 미리 설계한 B롤 레퍼런스 보드. 영상이 정물 사진처럼 굳는 문제를 푼다.",
      when: "AI 광고 영상에 손 동작·슬로모션·전환 컷을 넣고 싶을 때.",
      prompt: `Create a single high-resolution, densely packed b-roll reference sheet titled "B-ROLL BOARD" using the attached photo of the product as the single source of truth for design, materials, color, branding and finish. The product must be identical across every panel. All on-image labels in ENGLISH.

Editorial product b-roll board layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, commercial production / on-set UI. Structured but flexible, readable and premium; adapts to any aspect ratio.

Include a prominent hero shot of the product mid-action in an ad scene (being picked up, opening, etc.) with a metadata block:
PRODUCT NAME · BRAND · CATEGORY · USE CONTEXT
HOOK MOMENT: {{후킹_장면_예_cap_pops_off_in_slow_motion}}
TARGET AUDIENCE: (1 line)
CAMERA APPROACH: {{촬영_방식_예_slow-mo_macro}}
USE CASE: {{용도_예_6s_teaser}}

PANEL 01 — INTERACTION SHOTS (4 frames with a manicured hand): PICKING UP · PLACING DOWN · OPENING · CLOSING.
PANEL 02 — ENVIRONMENTAL CONTEXT (4): {{사용_장소_예_ON_BATHROOM_COUNTER_·_IN_AN_OPEN_BAG_·_ON_A_SHELF_·_IN_THE_STUDIO}}.
PANEL 03 — MOTION / SLOW-MO (4): SPRAYING OR POURING · ROTATING · LIQUID DROP · FALLING ONTO SURFACE.
PANEL 04 — DETAIL MACROS (4): material finish · liquid or texture · label / branding · mechanism / closure.
PANEL 05 — HERO TRANSITIONS (4): EXTREME CLOSE-UP · PULL-BACK · TOP-DOWN · DRAMATIC SPOTLIGHT.
PANEL 06 — BRAND COLOR PALETTE: 6 swatches with HEX codes from product and scene tones.

Bottom caption: "Use this b-roll board as a visual reference for consistent depiction of the product across all generations." Bottom-right tags: STYLE · Premium · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent product in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "6장 보드 시스템 ③. 동작이 많은 영상 프롬프트와 함께 넣는다. 사용 장소 패널은 제품에 맞게 바꾼다(음료라면 카페 테이블·피크닉 등).",
      tags: ["이미지", "레퍼런스 보드", "B롤", "광고", "영상 제작"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },
    {
      id: "drive-adboard-story",
      title: "광고 레퍼런스 보드 ④ 12컷 스토리",
      en: "Six-Board System — Story Board",
      cat: "image",
      type: "drive",
      summary: "대표 장면 한 장으로 문제→반전→제품→감정→태그라인 흐름의 12컷 광고 스토리보드, 감정 비트·카메라 노트·조명 흐름까지 한 장에.",
      when: "AI 광고가 '멋진 클립'에서 끝나지 않고 이야기 흐름을 갖게 하고 싶을 때.",
      prompt: `Create a single high-resolution, densely packed storyboard reference sheet titled "STORY BOARD" using the attached photo as the single source keyframe for a brand campaign. Generate a sequential 12-shot ad-campaign storyboard that breaks the spot into a coherent narrative — same character(s), same product, same location, same lighting continuity. All on-image labels in ENGLISH.

Editorial ad-campaign storyboard layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, brand-campaign / agency UI. Flexible balanced placement with clear hierarchy and continuity; adapts to any aspect ratio.

Include a prominent source keyframe (the hero brand frame) with a metadata block:
CAMPAIGN NAME · BRAND · PRODUCT · DURATION: {{길이_예_30s}}
SETTING · TALENT
NARRATIVE BEAT: problem → magic → product → emotion → tagline
TARGET AUDIENCE: (1 line)
TONE / VIBE: {{톤_예_warm}}
CALL TO ACTION: {{행동_유도_예_Try_it_free_today}}

PANEL 01 — SHOT SEQUENCE (12 frames in narrative order, each labeled, identical continuity): 01 ESTABLISHING WIDE · 02 CHARACTER INTRO MEDIUM · 03 INTRIGUE / TENSION CLOSE-UP · 04 PRODUCT TEASE INSERT · 05 INTERACTION MOMENT · 06 PRODUCT HERO BEAUTY SHOT · 07 EMOTIONAL REACTION CU · 08 LIFESTYLE WIDE · 09 PRODUCT IN USE · 10 RESOLUTION CLOSE-UP · 11 LOGO REVEAL · 12 CTA / TAGLINE END FRAME.
PANEL 02 — KEY EMOTIONAL BEATS (3 highlighted close-ups from the sequence).
PANEL 03 — CAMERA NOTES (4–5 entries with small icons): lens, motion, framing, height.
PANEL 04 — LIGHTING CONTINUITY (4 frames showing how light evolves).
PANEL 05 — BRAND / GRAPHIC ELEMENTS (4 specimens): logo lockup · typography sample · CTA mark · packaging cue.
PANEL 06 — COLOR PALETTE: 6 swatches with HEX codes.

Bottom caption: "Use this story board as a visual reference for consistent depiction of the campaign across all generations." Bottom-right tags: STYLE · Editorial · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent characters, product, location and continuity, 8K, fine grain, cinematic color grading.`,
      tip: "6장 보드 시스템 ④. 영상 프롬프트에 '0–3초: 01–02컷, 3–8초: 03–05컷…'처럼 시간 구간을 함께 적으면 흐름을 잘 따른다.",
      tags: ["이미지", "레퍼런스 보드", "스토리보드", "광고", "영상 제작"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },
    {
      id: "drive-adboard-location",
      title: "광고 레퍼런스 보드 ⑤ 장소",
      en: "Six-Board System — Location Board",
      cat: "image",
      type: "drive",
      summary: "장소 사진 한 장으로 네 방향 공간 뷰·시간대 4종·소재 클로즈업·소품·날씨 4종·색상표를 한 장에 담은 로케이션 레퍼런스 보드.",
      when: "AI 영상이 컷마다 다른 방을 만들어 내는 문제를 막을 때 (매장·아틀리에·루프탑 등).",
      prompt: `Create a single high-resolution, densely packed location reference sheet titled "LOCATION BOARD" using the attached photo of the location as the single source of truth for its architecture, atmosphere, lighting, materials and color palette. All on-image labels in ENGLISH.

Editorial campaign-location board layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, location-scout UI. Structured but flexible, readable and premium; adapts to any aspect ratio.

Include a prominent hero shot (defining wide or signature campaign angle) with a metadata block:
LOCATION NAME · TYPE: {{장소_유형_예_boutique}} · ERA · MOOD
ARCHITECTURE: (key features)
MATERIALS: (marble, concrete, wood, brass, glass, linen…)
LIGHTING CHARACTER: (soft / hard / mixed / golden window-led)
BRAND FIT: {{브랜드_성격_예_minimal_luxury}}
BEST CAMERA ANGLES: (1–2 lines)
PURPOSE: (campaign / lookbook / launch event / e-com)

PANEL 01 — CORNER COVERAGE: 4 views of the same location from clearly different camera positions — ENTRANCE VIEW · OPPOSITE VIEW · LEFT CORNER VIEW · RIGHT CORNER VIEW. Each reveals a different side (entrances, walls, corners, depth, foreground objects) while keeping the same architecture, materials, furniture, lighting and atmosphere. No repeated compositions.
PANEL 02 — TIME OF DAY (4 same-angle): DAWN · NOON · GOLDEN HOUR · NIGHT.
PANEL 03 — MATERIAL DETAILS (4 macros): floor · wall · structural element · soft material.
PANEL 04 — SET DRESSING (5 isolated prop or signage studies on dark background).
PANEL 05 — WEATHER / MOOD (4 same-angle): CLEAR SUNNY · OVERCAST · RAIN-SOAKED · MISTY FOG.
PANEL 06 — COLOR PALETTE: 6 swatches with HEX codes.

Bottom caption: "Use this location board as a visual reference for consistent depiction of the campaign environment across all generations." Bottom-right tags: STYLE · Editorial · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent location in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "6장 보드 시스템 ⑤. 인물 보드와 함께 영상 모델에 넣으면 '한 세계 안에서 찍은' 광고가 된다. 실내라면 날씨 패널 대신 창밖 풍경 변화로 바꿔도 된다.",
      tags: ["이미지", "레퍼런스 보드", "장소", "광고", "영상 제작"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },
    {
      id: "drive-adboard-mascot",
      title: "광고 레퍼런스 보드 ⑥ 마스코트",
      en: "Six-Board System — Mascot Board",
      cat: "image",
      type: "drive",
      summary: "마스코트 이미지 한 장으로 5방향·표정 8개·액션 포즈 5개·디테일·패키지/간판/굿즈 적용 예·색상표를 담은 3D 마스코트 보드.",
      when: "브랜드 캐릭터가 이미지·영상마다 모습이 바뀌는 문제를 막을 때, 마스코트 설정집.",
      prompt: `Create a single high-resolution, densely packed mascot reference sheet titled "MASCOT BOARD" using the attached image of the mascot character as the single source of truth for design, proportions, color, expression language and branding. The mascot must be identical across every panel. All on-image labels in ENGLISH.

Editorial mascot-design board layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, character-design studio UI. Highly designed but flexible arrangement, readable and premium; adapts to any aspect ratio.

Include a prominent hero portrait of the full mascot in a signature greeting pose with a metadata block:
MASCOT NAME · BRAND · CATEGORY: {{분야_예_food}}
PERSONALITY: {{성격_예_curious,_cheerful,_clumsy,_brave}}
CATCHPHRASE: {{캐치프레이즈_예_Snack_happy!}}
AGE FEEL · SIZE / SCALE
COLOR DNA: (primary + accent)
USE CASES: (logo / packaging / ads / merch / animation)
BACKSTORY: (1–2 lines)

PANEL 01 — VIEWS (5 same-pose angles): FRONT · 3/4 LEFT · SIDE · BACK · 3/4 RIGHT.
PANEL 02 — EXPRESSIONS (8): HAPPY · WAVING · EXCITED · SUSPICIOUS · LAUGHING · WINKING · CONFUSED · DETERMINED.
PANEL 03 — ACTION POSES (5 full-body): GREETING · POINTING · HOLDING PRODUCT · RUNNING · SITTING.
PANEL 04 — DETAIL MACROS (4): FACE / EYES · HANDS OR PAWS · LOGO PATCH · MATERIAL FINISH.
PANEL 05 — BRAND APPLICATIONS (4 mockups): ON PACKAGING · ON STOREFRONT SIGN · IN A PRINT AD · ON MERCH.
PANEL 06 — BRAND COLOR PALETTE: 6 swatches with HEX codes.

Bottom caption: "Use this mascot board as a visual reference for consistent depiction of the mascot across all generations." Bottom-right tags: STYLE · Brand · 3D Render · Playful.

Style: highly polished photorealistic 3D character render, high-end animated-film shading, subsurface scattering, soft volumetric lighting, consistent mascot in every panel, 8K.`,
      tip: "6장 보드 시스템 ⑥. 원본 가이드의 특정 광고 제작 도구 홍보 부분은 빼고 프롬프트만 옮겼다. 마스코트가 아직 없으면 먼저 간단한 마스코트 이미지를 만든 뒤 이 보드로 굳힌다.",
      tags: ["이미지", "레퍼런스 보드", "마스코트", "브랜딩", "3D"],
      sources: [{ name: "내 드라이브: Reference Board System AdFlow Guide.pdf", url: "https://drive.google.com/file/d/1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z/view" }],
      drive: { fileId: "1WuIpjyRZ2SLxY7NIxjS2OUuFdV5y490z", title: "Reference Board System AdFlow Guide.pdf", modifiedTime: "2026-05-21T21:47:06.111Z" },
    },

    /* ── 2026-12-02 묶음 10 ── */
    {
      id: "drive-cineboard-pose",
      title: "시네마틱 보드 · 포즈 (애니메이션용)",
      en: "Cinematic Reference Boards — Pose Board",
      cat: "image",
      type: "drive",
      summary: "인물 사진 한 장으로 기본 동작 5·액션 5·표정 5·4방향을 한 장에 담은 포즈 레퍼런스 보드. 영상으로 움직일 캐릭터를 고정한다.",
      when: "AI 영상에서 캐릭터가 걷고 뛰고 싸우는 장면을 일관되게 만들 때.",
      prompt: `Create a single high-resolution, densely packed character pose reference sheet titled "POSE BOARD" using the attached photo of the character as the single source of truth for face, hair, body proportions and outfit. The character must be identical across every panel — same person, same age, same outfit. All on-image labels in ENGLISH.

Editorial animation-reference layout: dark near-black background, thin yellow neon accent light, faint film-grain overlay, studio reference UI. Main title in large bold uppercase serif lettering in glowing warm gold-yellow neon with a soft halo; panel headers in smaller yellow uppercase sans-serif. Organized but flexible arrangement; adapts to any aspect ratio.

Include a large full-body hero standing shot with a metadata block:
NAME · AGE · BUILD · HEIGHT
OUTFIT: (exact clothing from the attached photo)
POSE LANGUAGE: {{몸짓_성격_예_confident}}
CENTER OF GRAVITY · DOMINANT HAND
PURPOSE: animation and video-generation reference

PANEL 01 — BASIC POSES (5 full-body, identical outfit and lighting): STAND · SIT · WALK · RUN · JUMP.
PANEL 02 — ACTION POSES (5 dynamic full-body): {{액션_예_FIGHT_STANCE_·_THROW_·_DODGE_·_CLIMB_·_LAND}}.
PANEL 03 — EXPRESSIONS (5 headshots): NEUTRAL · LAUGH · ANGRY · SAD · SURPRISED.
PANEL 04 — ANGLE COVERAGE (4 standing neutral): FRONT · 3/4 · SIDE · BACK.
PANEL 05 — COLOR PALETTE: 6 swatches with HEX codes from outfit and skin tones.

Bottom caption: "Use this pose sheet as a visual reference for consistent animation of the character across all generations." Bottom-right tags: STYLE · Animation Ready · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent character in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "시네마틱 보드 세트(8종) 중 하나. 같은 금색 네온 제목을 모든 보드에 유지하면 인물·무기·괴물·장소가 한 작품처럼 묶인다. 인물·마스코트·장소 보드는 '광고 레퍼런스 보드' 카드와 거의 같아 따로 만들지 않았다. 'photorealistic'을 anime·claymation으로 바꾸면 화풍만 바뀐다.",
      tags: ["이미지", "레퍼런스 보드", "포즈", "영상 제작", "참고 사진"],
      sources: [{ name: "내 드라이브: Reference Boards Cinematic Guide.pdf", url: "https://drive.google.com/file/d/1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw/view" }],
      drive: { fileId: "1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw", title: "Reference Boards Cinematic Guide.pdf", modifiedTime: "2026-06-14T08:04:38.358Z" },
    },
    {
      id: "drive-cineboard-creature",
      title: "시네마틱 보드 · 괴물 도감",
      en: "Cinematic Reference Boards — Creature Board",
      cat: "image",
      type: "drive",
      summary: "괴물 이미지 한 장으로 이름·전설·목격 장면·공포의 해부도·약점 지도·전리품까지 담은 '사냥꾼의 도감' 한 페이지.",
      when: "게임·웹소설·TRPG 몬스터 설정, 판타지 세계관 자료.",
      prompt: `Create a single high-resolution, densely packed creature bestiary reference sheet titled "CREATURE BOARD" using the attached image of the creature as the single source of truth for anatomy, texture, color and proportions. The creature must be identical across every panel — same species, same individual. All on-image labels in ENGLISH.

TITLE: "CREATURE BOARD" at the top in large bold uppercase serif lettering in glowing warm gold-yellow neon (#FFD700 range) with a soft outer halo on the near-black background. Panel headers in smaller yellow uppercase sans-serif.

Styled as a HUNTER'S BESTIARY ENTRY: dark near-black background, thin yellow neon accent light, faint film-grain overlay, subtle parchment-and-ink accents suggesting an ancient tome translated into a modern production board. Flexible balanced arrangement; adapts to any aspect ratio.

Hero portrait of the full creature in a neutral standing or resting pose on a clean studio backdrop, with a metadata block:
TRUE NAME · COMMON NAMES (3 — what villagers, hunters, scholars call it)
CLASSIFICATION: {{분류_예_Beast-class}}
KNOWN AGE · ESTIMATED SIZE · ESTIMATED WEIGHT
KNOWN HABITATS (3 regions) · FIRST RECORDED SIGHTING
CONFIRMED KILLS BY THIS SPECIMEN · CULTURAL SIGNIFICANCE (1–2 lines)
LEGEND: (2–3 lines of in-world lore)

PANEL 01 — VIEWS (4 full-body, identical lighting): FRONT · 3/4 LEFT · SIDE LEFT · BACK.
PANEL 02 — KNOWN SIGHTINGS (4 atmospheric, slightly degraded like recovered evidence): IN ITS HUNTING GROUNDS AT DUSK · EMERGING FROM ITS LAIR · MID-ATTACK ON PREY (suggested, not graphic) · SEEN AT DISTANCE BY A FLEEING WITNESS.
PANEL 03 — ANATOMY OF FEAR (3 macros): MOUTH / JAWS · CLAWS OR PRIMARY KILLING ANATOMY · DISTINCTIVE SIGNATURE FEATURE.
PANEL 04 — KNOWN WEAKNESSES: one full-body diagram with thin yellow leader lines to labeled weak points (e.g. "EYE — VULNERABLE TO PIERCE", "JOINT EXPOSED FROM REAR").
PANEL 05 — TROPHIES / REMAINS (4 museum-style artifacts, labeled): A SEVERED CLAW · A SINGLE TOOTH · A BONE FRAGMENT · A PIECE OF HIDE OR SCALE.
PANEL 06 — COLOR PALETTE: 6 HEX swatches labeled by anatomical zone.

Bottom caption: "Use this bestiary board as a visual and lore reference for consistent depiction of the creature across all generations." Bottom-right tags: STYLE · Bestiary · Realistic · Cinematic.

Style: photorealistic, premium dark-fantasy bestiary presentation, consistent creature in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "이름·전설은 비워 두면 이미지에서 알아서 지어낸다. 괴물 이미지가 없으면 먼저 괴물 한 장을 생성한 뒤 이 보드로 굳힌다. 여러 괴물에 돌리면 같은 양식의 도감 시리즈가 된다.",
      tags: ["이미지", "레퍼런스 보드", "괴물", "판타지", "세계관"],
      sources: [{ name: "내 드라이브: Reference Boards Cinematic Guide.pdf", url: "https://drive.google.com/file/d/1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw/view" }],
      drive: { fileId: "1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw", title: "Reference Boards Cinematic Guide.pdf", modifiedTime: "2026-06-14T08:04:38.358Z" },
    },
    {
      id: "drive-cineboard-weapon",
      title: "시네마틱 보드 · 무기",
      en: "Cinematic Reference Boards — Weapon Board",
      cat: "image",
      type: "drive",
      summary: "무기 사진 한 장으로 6방향 뷰·분해도·각인 클로즈업·사용 동작 4개·색상표를 담은 무기 설정 보드.",
      when: "게임·영상 속 주인공 무기를 장면마다 같은 모양으로 유지할 때, 소품 설정 자료.",
      prompt: `Create a single high-resolution, densely packed weapon reference sheet titled "WEAPON BOARD" using the attached photo of the weapon as the single source of truth for design, materials, proportions, color and detailing. The weapon must be identical across every panel — same item, same era, same condition. All on-image labels in ENGLISH.

Editorial weapon-design board: dark near-black background, thin yellow neon accent light, faint film-grain overlay, armory / production-design UI. Main title top-left in large bold uppercase serif lettering in glowing warm gold-yellow neon with a soft halo; panel headers in smaller yellow uppercase sans-serif. Flexible, readable, premium; adapts to any aspect ratio.

Hero shot of the weapon on a neutral plinth with a metadata block:
WEAPON NAME · CLASS: {{종류_예_sword}} · ERA · ORIGIN MATERIAL · LENGTH · WEIGHT · REACH
DAMAGE TYPE: (cutting / piercing / blunt / energy)
HANDLING: (one-handed / two-handed / mounted)
SIGNATURE FEATURE: (1 line)
LORE / WIELDER: (1 line)

PANEL 01 — VIEWS (6 on a neutral plinth, identical lighting): FRONT · 3/4 LEFT · LEFT SIDE · BACK · 3/4 RIGHT · TOP-DOWN.
PANEL 02 — ANATOMY BREAKDOWN: exploded view with components separated and labeled by thin yellow leader lines (grip · guard · blade · pommel · etc.).
PANEL 03 — DETAILS (4 macros): GRIP / HANDLE · MAKER'S MARK OR ENGRAVING · STRIKING SURFACE / EDGE · WEAR / BATTLE DAMAGE.
PANEL 04 — IN-USE (4 action poses): READY STANCE · MID-STRIKE · BLOCK / PARRY · SHEATHED / HOLSTERED.
PANEL 05 — COLOR PALETTE: 6 HEX swatches from the weapon's surfaces.

Bottom caption: "Use this weapon board as a visual reference for consistent depiction of the weapon across all generations." Bottom-right tags: STYLE · Premium · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent weapon in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "칼을 도끼·활·총 사진으로 바꿔도 같은 프롬프트가 그대로 맞춰진다. 분해도 패널의 부품 이름은 종류에 맞게 바꿔 주면 더 정확하다(활: limb · riser · string).",
      tags: ["이미지", "레퍼런스 보드", "무기", "소품", "게임"],
      sources: [{ name: "내 드라이브: Reference Boards Cinematic Guide.pdf", url: "https://drive.google.com/file/d/1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw/view" }],
      drive: { fileId: "1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw", title: "Reference Boards Cinematic Guide.pdf", modifiedTime: "2026-06-14T08:04:38.358Z" },
    },
    {
      id: "drive-cineboard-vehicle",
      title: "시네마틱 보드 · 탈것",
      en: "Cinematic Reference Boards — Vehicle Board",
      cat: "image",
      type: "drive",
      summary: "자동차·배·우주선 사진 한 장으로 6방향·실내·주행 장면·사람 대비 크기·색상표를 담은 탈것 설정 보드.",
      when: "영상·게임에서 같은 차량을 여러 장면에 등장시킬 때, 메카·탈것 설정 자료.",
      prompt: `Create a single high-resolution, densely packed vehicle reference sheet titled "VEHICLE BOARD" using the attached photo of the vehicle as the single source of truth for design, materials, proportions, color and detailing. The vehicle must be identical across every panel — same model, same era, same condition. All on-image labels in ENGLISH.

Editorial vehicle-design board: dark near-black background, thin yellow neon accent light, faint film-grain overlay, automotive / production-design UI. Main title top-left in large bold uppercase serif lettering in glowing warm gold-yellow neon with a soft halo; panel headers in smaller yellow uppercase sans-serif. Flexible, readable, premium; adapts to any aspect ratio.

Hero shot of the vehicle at a 3/4 angle on a neutral studio surface with a metadata block:
VEHICLE NAME · CLASS: {{종류_예_car}} · ERA · ORIGIN · MAKER
DIMENSIONS (L × W × H) · WEIGHT · POWERTRAIN / ENGINE · TOP SPEED
SEATS / CREW CAPACITY · CONDITION: (pristine / used / weathered / wreck)
SIGNATURE FEATURE: (1 line) · LORE / OWNER: (1 line)

PANEL 01 — VIEWS (6, identical lighting): FRONT · 3/4 FRONT · SIDE · 3/4 REAR · REAR · TOP-DOWN.
PANEL 02 — INTERIOR (3): DRIVER SEAT / COCKPIT · DASHBOARD / CONTROLS · REAR SEATS / CARGO.
PANEL 03 — DETAILS (4 macros): BADGE / EMBLEM · WHEEL / PROPULSION · HEADLIGHT OR FRONT FACE · WEAR OR SIGNATURE TEXTURE.
PANEL 04 — IN-MOTION / IN-ENVIRONMENT (3): PARKED IN CONTEXT · MOVING AT SPEED · DRAMATIC HERO ANGLE (low angle, weather, atmosphere).
PANEL 05 — SCALE COMPARISON: the vehicle beside a 1.8 m human silhouette.
PANEL 06 — COLOR PALETTE: 6 HEX swatches from body, interior and accents.

Bottom caption: "Use this vehicle board as a visual reference for consistent depiction of the vehicle across all generations." Bottom-right tags: STYLE · Premium · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent vehicle in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "원본은 탈것 종류로 '전투용 짐승'까지 예로 든다. 실내 패널은 배·말처럼 실내가 없는 탈것이면 '안장·조종석' 등으로 바꾼다.",
      tags: ["이미지", "레퍼런스 보드", "자동차", "탈것", "영상 제작"],
      sources: [{ name: "내 드라이브: Reference Boards Cinematic Guide.pdf", url: "https://drive.google.com/file/d/1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw/view" }],
      drive: { fileId: "1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw", title: "Reference Boards Cinematic Guide.pdf", modifiedTime: "2026-06-14T08:04:38.358Z" },
    },
    {
      id: "drive-cineboard-object",
      title: "시네마틱 보드 · 소품·제품 카탈로그",
      en: "Cinematic Reference Boards — Object Board",
      cat: "image",
      type: "drive",
      summary: "물건 사진 한 장으로 6방향·세부 6곳·사용 맥락 3장면·조명 4종·색상표를 담은 카탈로그형 소품/제품 보드.",
      when: "영상 속 핵심 소품, 실제 상품 카탈로그 이미지를 일관되게 만들 때.",
      prompt: `Create a single high-resolution, densely packed product / object reference sheet titled "OBJECT BOARD" using the attached photo of the object as the single source of truth for design, materials, proportions, color and detailing. The object must be identical across every panel — same item, same era, same condition. All on-image labels in ENGLISH.

Editorial product-design board: dark near-black background, thin yellow neon accent light, faint film-grain overlay, premium industrial-design UI. Main title in glowing warm gold-yellow neon serif; panel headers in smaller yellow uppercase sans-serif. Controlled but flexible arrangement; adapts to any aspect ratio.

Hero product shot (strong studio angle) with a metadata block:
NAME · ERA · ORIGIN · MATERIAL · DIMENSIONS · WEIGHT
DESCRIPTION: (1–2 lines)
KEY FEATURES: (3–5 bullets)
CONDITION: (pristine / weathered / aged)
PURPOSE: {{용도_예_luxury_watch_hero_prop}}

PANEL 01 — VIEWS (6 on a neutral plinth, identical lighting): FRONT · 3/4 LEFT · LEFT SIDE · BACK · 3/4 RIGHT · TOP-DOWN.
PANEL 02 — DETAILS (6 macros): top surface · grip / handle · maker's mark or engraving · edge or seam · base / underside · functional detail (button, hinge, mechanism).
PANEL 03 — IN-CONTEXT (3): IN A HAND · ON A WORKSURFACE WITH RELATED OBJECTS · IN ITS NATURAL ENVIRONMENT.
PANEL 04 — LIGHTING / MOOD (4 same-angle): SOFT DAYLIGHT · WARM TUNGSTEN · COOL BLUE NIGHT · HARD CINEMATIC SIDE-LIGHT.
PANEL 05 — COLOR PALETTE: 6 HEX swatches from the object's surfaces.

Bottom caption: "Use this product board as a visual reference for consistent depiction of the object across all generations." Bottom-right tags: STYLE · Premium · Realistic · Cinematic.

Style: photorealistic, no illustration, consistent object in every panel, 8K, fine grain, cinematic color grading.`,
      tip: "광고용이면 '광고 레퍼런스 보드 ② 제품'(패키지·사용 장면 중심)이, 영화·게임 소품이면 이 보드(세부·맥락 중심)가 맞다.",
      tags: ["이미지", "레퍼런스 보드", "소품", "제품 사진", "참고 사진"],
      sources: [{ name: "내 드라이브: Reference Boards Cinematic Guide.pdf", url: "https://drive.google.com/file/d/1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw/view" }],
      drive: { fileId: "1FBG_-y3dY2VpZPBwDaudwkK61a9yQrrw", title: "Reference Boards Cinematic Guide.pdf", modifiedTime: "2026-06-14T08:04:38.358Z" },
    },
    {
      id: "drive-figurine-on-desk",
      title: "1/7 피규어와 그걸 닦는 나",
      en: "Self Figurine Miniature",
      cat: "image",
      type: "drive",
      summary: "책상 위 투명 받침대에 선 1/7 크기 내 피규어를, 같은 옷을 입은 실제 내가 붓으로 조심스레 닦는 장면.",
      when: "피규어 트렌드 사진, 재미있는 프로필, 굿즈 홍보.",
      prompt: `Use the reference photo to create a hyper-realistic scene featuring a 1/7 scale commercialized figurine of the person in the photo. The figurine is realistic and stands on a round transparent acrylic base placed on a computer desk. Next to the desk, the real-life version of the same person, wearing the same outfit as in the reference photo, is carefully cleaning the figurine with a fine brush. The environment is a modern, brightly lit studio room with shelves in the background holding a collection of toys.`,
      tip: "원본의 오타(DEST→desk)를 고쳤고 '남자'로 고정된 표현을 성별 무관하게 바꿨다.",
      tags: ["이미지", "피규어", "미니어처", "재미", "참고 사진"],
      sources: [{ name: "내 드라이브: Self Figurine Miniature Prompt.pdf", url: "https://drive.google.com/file/d/1xFzjgmBhxuD0cyuKMUk--B0NqjLNp7re/view" }],
      drive: { fileId: "1xFzjgmBhxuD0cyuKMUk--B0NqjLNp7re", title: "Self Figurine Miniature Prompt.pdf", modifiedTime: "2026-07-06T03:48:04.823Z" },
    },
    {
      id: "drive-holding-my-sketch",
      title: "내 스케치를 들고 선 거리 사진",
      en: "Sketch Version Poster",
      cat: "image",
      type: "drive",
      summary: "번화가 한복판에서 내가 나를 그린 연필 스케치 보드를 들고 선 시네마틱 거리 사진. 실물과 그림의 대비가 포인트.",
      when: "크리에이터·작가 프로필, '그림 그리는 나' 소개 이미지.",
      prompt: `Use my uploaded image as a STRICT facial reference with absolute identity preservation. Maintain my exact facial structure, eyes, nose, lips, hairstyle, skin tone, facial proportions and recognizable identity. No facial drift, no beautification, no reinterpretation.

Create an ultra-realistic cinematic street photography portrait on a busy city street with natural depth of field and soft background blur. I am standing confidently in the center of the frame wearing {{의상_예_an_oversized_black_hoodie,_relaxed_cargo_pants_and_casual_streetwear}}. My expression is playful, slightly mischievous and authentic, as if proudly showing my creative side.

I am holding a large white poster board in front of me. Important: the poster contains ONLY ONE hand-drawn sketch illustration of me, not multiple versions. The sketch: black-and-white pencil drawing, highly detailed expressive line art, realistic facial resemblance, artist sketchbook style, clean white background, subtle shading, visible hand-drawn strokes. At the bottom of the sketch write: {{이름_예_EMMA}}. Around the sketch add only a few minimal doodles: tiny stars, small hearts, a paper airplane, light sketch arrows, subtle creative marks. Keep the poster simple and powerful.

Mood: creative, inspiring, authentic, artistic, creator-movement campaign, documentary-style photography.
Style: ultra-realistic street portrait, shallow depth of field, natural lighting, premium editorial photography, magazine quality, cinematic storytelling, 8K.
Composition: the real me and the sketch version of me create a strong contrast between the artist and the art, with the single sketch as the clear focal point.`,
      tip: "스케치가 여러 장 나오면 'ONLY ONE' 문장을 지우지 말고 한 번 더 강조한다. 이름은 영문 대문자가 가장 깔끔하게 나온다.",
      tags: ["이미지", "스케치", "거리 사진", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Sketch Version Poster Prompt.pdf", url: "https://drive.google.com/file/d/1IOU6qyNe1QYCfdVf9HSFkvX4VvB_VU8L/view" }],
      drive: { fileId: "1IOU6qyNe1QYCfdVf9HSFkvX4VvB_VU8L", title: "Sketch Version Poster Prompt.pdf", modifiedTime: "2026-06-10T03:52:31.150Z" },
    },
    {
      id: "drive-sock-puppet-scene",
      title: "양말 인형극으로 다시 찍기",
      en: "Sock Puppet Scene",
      cat: "image",
      type: "drive",
      summary: "사진 구도를 그대로 둔 채 등장인물을 단추 눈·털실 머리의 손수 만든 양말 인형으로, 배경은 골판지 무대로 바꾼다.",
      when: "웃긴 단체 사진·커플 사진 변환, 아이와 함께 보는 재미 이미지.",
      prompt: `Reimagine the uploaded photo as a scene performed entirely by handmade sock puppets. Preserve the exact composition, camera angle, framing, crop, subject position, pose and scene layout — every element stays in the same place at the same size. Only the visual medium changes.

Convert every human subject into a sock puppet: a knitted or cotton sock covering an unseen hand, the toe forming the head and a folded mouth opening at the heel. Two large mismatched button eyes (sometimes googly plastic eyes, sometimes felt eyes), yarn hair sewn on top, simple felt accessories (cardboard glasses, a tiny knit hat, a bow tie, a ribbon). Visible big crooked stitches in contrasting thread. The sock fabric is slightly worn and faded, soft cotton or wool, sometimes striped or patterned. The hand inside is implied but not visible. Each pose follows the original, interpreted as the natural shape a hand can make inside a sock — slightly awkward and charming.

Lighting: warm, soft homemade lighting like a kid's bedroom puppet show, slight handheld feel. The background becomes a simple painted cardboard backdrop or fabric-curtain version of the original setting. Lovingly homemade DIY aesthetic, like a child's craft project.`,
      tip: "원본 PDF의 할인 코드·제휴 링크는 뺐다. 사람이 많은 사진일수록 인형극 느낌이 잘 산다.",
      tags: ["이미지", "인형", "수공예", "재미", "참고 사진"],
      sources: [{ name: "내 드라이브: Sock Puppet Prompt.pdf", url: "https://drive.google.com/file/d/1bQh11tqe2fxdhScGlZh9IwrWC8g3ReaH/view" }],
      drive: { fileId: "1bQh11tqe2fxdhScGlZh9IwrWC8g3ReaH", title: "Sock Puppet Prompt.pdf", modifiedTime: "2026-06-12T12:31:28.280Z" },
    },
    {
      id: "drive-battery-1-percent",
      title: "배터리 1% 방전된 나",
      en: "Standby Mode Portrait",
      cat: "image",
      type: "drive",
      summary: "머리 크고 몸 작은 내가 벽 콘센트 옆에 축 늘어져 앉아 있고, 머리 위엔 빨간 '1%' 배터리 아이콘. 공감형 밈 사진.",
      when: "월요일·야근 공감 게시물, 웃긴 프로필, 메신저 상태 이미지.",
      prompt: `Use the uploaded portrait as the strict identity reference for the face, facial structure, eyes, eyebrows, nose, lips, skin tone, hairstyle, hair color, age impression and overall vibe. Create a high-quality, realistic, humorous portrait of the same person as an "out of battery" character who looks completely drained and in need of charging.

CONCEPT: the person's energy is at 1% and they need to be recharged — funny, relatable, slightly pitiful, adorable, meme-friendly. A realistic comedic visual, not a cartoon: "this is me when my social battery is dead."

CHARACTER: humorous big-head, small-body proportions — the head noticeably oversized, the body small and tired-looking. The face stays highly recognizable.

EXPRESSION: tired, drained, sleepy, half-asleep or eyes closed from exhaustion, heavy eyelids, soft frown or neutral tired mouth, slightly slumped cheeks, total shutdown mode.

BATTERY: a clear, simple red battery icon reading "1%" above the head or near the top of the frame. Optionally a charging cable plugged into a wall outlet nearby.

ENVIRONMENT: a simple, believable, quiet indoor setting different from the reference background (bedroom corner, living-room floor, office corner, beside a wall outlet near a window). The wall outlet is visible; the room feels low-energy and uncluttered.

POSE: {{자세_예_sitting_on_the_floor_slumped_against_the_wall_beside_the_outlet,_legs_stretched_out_weakly,_hands_resting_limply_on_the_lap}} — exhausted, floppy, funny.

OUTFIT: a fitting tired-day outfit such as {{옷_예_an_oversized_hoodie_and_lounge_pants}}; realistic, relaxed, slightly messy, not glamorous.

IDENTITY: keep the person's natural gender presentation and attractiveness; no distortion beyond the intentional big-head proportion.

LIGHTING: soft, calm, slightly dull window daylight or ambient indoor light, face clearly visible, no dramatic shadows.

COMPOSITION: vertical 4:5 or 9:16, full small body and big head visible, outlet and some floor/wall space included, battery icon clearly visible near the top.

NEGATIVE: cartoon, anime, illustration, grotesque distortion, horror, creepy face, extra limbs or fingers, unreadable battery icon, background copied from the reference, glamorous fashion shoot, dramatic cinematic scene, high-energy pose, bright smile, text clutter, watermark.`,
      tip: "원본은 자세·옷 후보를 길게 나열했는데 대표 예시를 빈칸으로 남기고 나머지는 줄였다. 배터리 숫자를 '0%', '3%'로 바꾸거나 'social battery' 문구를 넣어 변형할 수 있다.",
      tags: ["이미지", "밈", "재미", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Standby Mode Portrait Prompt.pdf", url: "https://drive.google.com/file/d/1F-sZeyhiVE32I8VOquBG3SK_XC7zvjZE/view" }],
      drive: { fileId: "1F-sZeyhiVE32I8VOquBG3SK_XC7zvjZE", title: "Standby Mode Portrait Prompt.pdf", modifiedTime: "2026-07-05T03:27:24.445Z" },
    },
    {
      id: "drive-dark-crow-portrait",
      title: "까마귀 떼와 흑백 고딕 초상",
      en: "Dark Crow Aesthetic",
      cat: "image",
      type: "drive",
      summary: "텅 빈 들판, 폭풍 구름, 바람에 날리는 긴 검은 코트, 주위를 맴도는 까마귀 떼. 카메라를 외면한 흑백 시네마틱 인물 사진.",
      when: "분위기 있는 프로필, 앨범·소설 표지, 다크 판타지 포스터.",
      prompt: `Keep my exact facial features, identity, hairstyle, skin tone, face shape and appearance unchanged.

Transform me into {{캐릭터_예_a_silent_dark_wanderer}}, standing alone in {{장소_예_a_vast_empty_field}}.
Wearing {{의상_예_a_long_black_wool_trench_coat_flowing_in_the_wind}}.
Surrounded by {{새_예_a_large_flock_of_black_crows}} flying around me at different distances, some passing close to the camera lens.
Weather: {{날씨_예_dark_storm_clouds_and_strong_wind}}.
Mood: {{분위기_예_powerful_and_mysterious}}.

Natural wind movement in hair and clothing. Looking away from the camera toward the horizon, calm expression, no smile.
Black and white cinematic photography, high contrast, moody lighting, minimalist composition, professional fashion editorial quality, natural human proportions, ultra realistic, photorealistic.`,
      tip: "원본의 '무한 공식'과 5가지 버전(까마귀 왕·길 잃은 영혼·어둠의 예언자·여성 고딕·남성 다크 히어로)을 빈칸 하나로 합쳤다. 캐릭터 예: Gothic Queen, Raven Lord, Storm Hunter / 장소 예: cliff edge, snow landscape, abandoned town / 새 예: ravens, owls, black doves, hawks. 핵심은 '인물은 정지, 새는 움직임'.",
      tags: ["이미지", "흑백", "고딕", "프로필", "참고 사진"],
      sources: [{ name: "내 드라이브: Steal This Dark Crow Aesthetic Trend.pdf", url: "https://drive.google.com/file/d/1YqEiN4Jn9jZZcSZPHbDh29WgEW637bH4/view" }],
      drive: { fileId: "1YqEiN4Jn9jZZcSZPHbDh29WgEW637bH4", title: "Steal This Dark Crow Aesthetic Trend.pdf", modifiedTime: "2026-06-06T07:51:49.945Z" },
    },
    {
      id: "drive-then-vs-now-vertical",
      title: "그때 vs 지금 세로 2단 사진",
      en: "Then vs Now Vertical Collage",
      cat: "image",
      type: "drive",
      summary: "위 칸엔 연도가 적힌 4~5살 어린 나, 아래 칸엔 카페 앞의 지금의 나. 같은 얼굴로 이어지는 세로 2단 콜라주.",
      when: "생일·성장 기념 게시물, 추억 스토리, 자기소개.",
      prompt: `Use the uploaded reference photo as the exact facial identity. Preserve facial features, skin tone and identity with high accuracy. Do not alter the person's face. Create a realistic "Then vs Now" two-frame vertical collage. Aspect ratio {{비율_예_9:16}}.

TOP FRAME ({{어릴_때_연도_예_2005}}):
An adorable 4–5-year-old {{아이_예_little_girl}} with the same facial identity, chubby cheeks and large expressive eyes, {{어릴_때_모습_예_long_dark_brown_hair_with_a_pastel_hair_clip,_wearing_a_vintage_white_dress_with_a_red_Peter_Pan_collar}}. Sitting indoors near a sunlit window with warm golden afternoon light, innocent expression, nostalgic early-2000s family-photo aesthetic. Add the text "{{어릴_때_연도_예_2005}}" in simple white font on the right side.

BOTTOM FRAME ({{지금_연도_예_2026}}):
The same person as a {{지금_나이·모습_예_21-year-old_young_woman}}, maintaining identical facial features, wearing {{지금_옷_예_a_white_fitted_baby_tee_under_a_light_gray_knit_vest}}. Standing in front of a cozy modern café with warm ambient lighting, shallow depth of field, candid lifestyle photography, calm and elegant vibe. Add the text "{{지금_연도_예_2026}}" in the same simple white font on the right side.

Ultra-realistic, photorealistic, cinematic lighting, realistic skin texture, natural colors, subtle film grain, shallow depth of field, premium lifestyle editorial, 85mm lens look, ultra-detailed, 8K.

Negative: anime, cartoon, illustration, CGI, painting, plastic skin, doll face, unrealistic child, bad anatomy, blurry, extra fingers or limbs, duplicate body parts, watermark, logo, captions, subtitles, oversaturated colors.`,
      tip: "원본은 여성용·남성용 2가지였는데 아이·모습·옷·연도를 빈칸으로 합쳤다. 남성 예: little boy in a vintage white T-shirt / 27-year-old man in a white oversized tee, 비율 4:5. 원본 여성판은 제목 연도(2003)와 글자 연도(2005)가 달랐는데 하나로 맞췄다. 원본 끝의 작성자 서명은 뺐다.",
      tags: ["이미지", "추억", "콜라주", "성장", "참고 사진"],
      sources: [{ name: "내 드라이브: Then vs Now Vertical Collage Prompt.pdf", url: "https://drive.google.com/file/d/1Vl9W8aAL-LHADpLr0vdPRYfmIsHfIaBo/view" }],
      drive: { fileId: "1Vl9W8aAL-LHADpLr0vdPRYfmIsHfIaBo", title: "Then vs Now Vertical Collage Prompt.pdf", modifiedTime: "2026-07-27T12:29:57.147Z" },
    },
    {
      id: "drive-five-ages-lineup",
      title: "다섯 나이의 나 한 줄 초상",
      en: "Timeless Soul Portrait",
      cat: "image",
      type: "drive",
      summary: "사진 한 장으로 7·15·27·45·70세의 내가 어깨를 맞대고 나란히 선 스튜디오 초상. 얼굴 골격은 그대로, 세월만 바뀐다.",
      when: "생일·환갑 기념, '나의 인생' 콘텐츠, 감성 SNS 게시물.",
      prompt: `Using the reference face provided, generate a single photorealistic studio composite showing the same individual at 5 ages of life, lined up shoulder-to-shoulder from left to right in a smooth age progression: {{나이들_예_a_child_around_7,_a_teenager_around_15,_a_young_adult_around_27,_a_mature_adult_around_45,_and_an_elder_around_70}}. {{배치_예_All_heads_on_one_straight_line}}.

Each figure is framed from the chest up, all looking directly into the camera with the same calm, slight expression.

Strict identity preservation across all five figures: identical eye shape, eye color, brow line, nose, ear shape and overall facial bone structure inherited from the reference, aged only with naturally evolving skin texture, fine lines and wrinkles, hairline, hair color (darker in youth, gradually greying with age), and slight changes in facial fullness.

Each figure dressed for its age: {{옷_예_a_striped_child's_tee,_a_hoodie_or_denim_jacket_for_the_teen,_a_casual_shirt_for_the_young_adult,_a_smart_shirt_or_blazer_for_the_mature_adult,_a_soft_cardigan_for_the_elder}}.

Even soft cinematic studio key light hitting all five figures consistently, gentle rim separation from the background, clean dark-grey gradient seamless studio backdrop (slightly darker at the edges, softly lit toward the centre). Photorealistic high-end editorial portrait photography, sharp facial detail, natural skin tones, 3:4 vertical composition, the five figures filling the frame shoulder-to-shoulder.`,
      tip: "원본 4가지 버전 중 가장 안정적인 V3를 기본으로 하고, V4의 계단 배치는 '배치' 빈칸으로 넣었다(예: Arrange the heads in a gentle ascending diagonal, each figure slightly higher than the previous one). 한 명만 어색하면 전체를 다시 돌린다. 변형: 3명(10·40·75), 흑백(monochrome, fine film grain), 연대별 스타일(1980s child, 1990s teen…).",
      tags: ["이미지", "나이 변화", "초상화", "스튜디오", "참고 사진"],
      sources: [{ name: "내 드라이브: Timeless Soul Portrait Guide.pdf", url: "https://drive.google.com/file/d/1RjxNwjvWWf0YwFctDrYeZhEcqLdvvxOr/view" }],
      drive: { fileId: "1RjxNwjvWWf0YwFctDrYeZhEcqLdvvxOr", title: "Timeless Soul Portrait Guide.pdf", modifiedTime: "2026-06-04T15:43:13.583Z" },
    },

    /* ── 2026-12-03 묶음 11 · Prompt-lib 폴더 인스타 캡처 ──
     * 건축 렌더 카메라 색보정 4장은 한 캐러셀(10장)에서 나왔다. 짝수 장이 표지, 홀수 장이 프롬프트라 표지는 건너뜀. */
    {
      id: "drive-arch-grade-luminous-facade",
      title: "반투명 파사드 해 질 녘 색보정",
      en: "Architectural Grade — Nikon Z6 III Luminous Facades",
      cat: "image",
      type: "drive",
      summary: "건축 렌더를 Nikon Z6 III로 찍은 듯 보정한다. 낮에서 저녁으로 넘어가는 푸른 회색 빛에 반투명 외벽이 은은하게 빛나는 에디토리얼 사진 톤.",
      when: "유리·폴리카보네이트·반투명 패널 외벽 렌더를 사진처럼 다듬을 때. 건축 공모전·포트폴리오 이미지.",
      prompt: `Grade the image with the natural, refined photographic character of the Nikon Z6 III, emphasizing the delicate interaction between translucent architectural surfaces and softly glowing interior light. Preserve a sophisticated balance of cool blue-grey ambient daylight, milky white facade panels and restrained warm illumination from within. Allow translucent materials to glow gently without losing surface texture, panel joints or structural definition. Maintain smooth transitions between illuminated and unlit areas, with rich but readable shadows and carefully controlled highlights. Avoid excessive bloom, artificial neon colors, dramatic contrast or exaggerated exposure. The overall image should feel atmospheric, precise and quietly luminous, resembling contemporary architectural editorial photography captured during the transition from daylight to evening.`,
      tip: "보정할 렌더 이미지를 함께 올리고 쓰는 편집 프롬프트다. 원본 게시물은 '사실적인 렌더도 저절로 사진처럼 보이지는 않는다'며 카메라마다 다른 색 성격을 입히자는 캐러셀이다. 같은 캐러셀의 다른 카메라 카드 3장(흙빛 건축, 움직임 정지, 볼트 천장)과 비교해 골라 쓰자.",
      tags: ["이미지", "건축", "렌더", "색보정", "카메라 룩"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261120_120148_Instagram.jpg (visoidai 캐러셀 3/10)", url: "https://drive.google.com/file/d/13nAi6TcJbN-wbPdyrxHVPEiuyWqC-XKP/view" }],
      drive: { fileId: "13nAi6TcJbN-wbPdyrxHVPEiuyWqC-XKP", title: "Screenshot_20261120_120148_Instagram.jpg", modifiedTime: "2026-12-03T06:00:12.306Z" },
    },
    {
      id: "drive-arch-grade-earthen",
      title: "흙빛 건축 중형 카메라 색보정",
      en: "Architectural Grade — Fujifilm GFX 50R Earthy Tones",
      cat: "image",
      type: "drive",
      summary: "흙다짐 벽·벽돌 같은 흙 재료 건축 렌더를 Fujifilm GFX 50R 중형 카메라 느낌의 모래·점토·황토 톤으로 보정한다.",
      when: "흙다짐(래미드 어스)·벽돌·석재 등 자연 재료 건축과 풍경이 함께 나오는 렌더를 다듬을 때.",
      prompt: `Grade the image with the refined medium-format photographic character of the Fujifilm GFX 50R, emphasizing the tactile richness of earthen architecture and its natural relationship with the landscape. Develop a restrained palette of sandy beige, warm clay, dusty terracotta, muted ochre and soft mineral greys. Preserve the subtle horizontal stratification of rammed-earth walls, delicate surface imperfections and natural material variations. Maintain smooth tonal transitions, exceptionally fine detail and balanced contrast, with warm directional sunlight, softly illuminated surfaces and readable recessed shadows. Avoid excessive warmth, artificial saturation, oversharpening or exaggerated texture enhancement. The atmosphere should feel grounded, elemental and timeless, resembling sophisticated architectural editorial photography.`,
      tip: "보정할 렌더 이미지를 함께 올린다. 흙다짐 벽이 아니면 'rammed-earth walls'를 실제 재료(brick walls, stone walls 등)로 바꿔 쓴다. 'Avoid …' 문장이 과한 채도·샤픈을 막아 주니 지우지 말자.",
      tags: ["이미지", "건축", "렌더", "색보정", "카메라 룩"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261120_120154_Instagram.jpg (visoidai 캐러셀 5/10)", url: "https://drive.google.com/file/d/1lFPBtLCOfhcv87DGYBF4W259HkS0Xw82/view" }],
      drive: { fileId: "1lFPBtLCOfhcv87DGYBF4W259HkS0Xw82", title: "Screenshot_20261120_120154_Instagram.jpg", modifiedTime: "2026-12-03T06:00:12.042Z" },
    },
    {
      id: "drive-arch-grade-frozen-motion",
      title: "사람 움직임 멈춘 건축 사진 색보정",
      en: "Architectural Grade — Sony A9 III Frozen Motion",
      cat: "image",
      type: "drive",
      summary: "사람이 오가는 건축 렌더를 Sony A9 III 고속 셔터로 잡은 듯, 건물은 반듯하고 사람 동작은 선명하게 멈춘 자연광 사진으로 보정한다.",
      when: "캠퍼스·광장·로비처럼 사람이 함께 나오는 건축 렌더를 생동감 있게 다듬을 때.",
      prompt: `Grade the image with the exceptionally responsive photographic character of the Sony A9 III, emphasizing the clarity and spontaneity of a perfectly captured moment. Preserve sharp architectural geometry while rendering moving figures and gestures with crisp, natural detail, as though frozen by a high-speed shutter. Use realistic daylight colors, restrained saturation, neutral concrete tones and balanced skin tones. Maintain clear separation between foreground activity and background architecture without artificial depth-of-field effects. Preserve authentic movement, clothing textures and natural body positions, avoiding staged or exaggerated gestures. The overall result should feel energetic yet carefully composed, resembling high-end contemporary architectural photography where architecture provides a precise, stable framework for everyday human activity.`,
      tip: "보정할 렌더 이미지를 함께 올린다. 렌더 속 인물이 어색할 때 특히 효과가 있다. 일부러 배경을 흐리지 않게(without artificial depth-of-field) 지시하니, 건물까지 또렷한 사진이 필요할 때 쓴다.",
      tags: ["이미지", "건축", "렌더", "색보정", "인물"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261120_120159_Instagram.jpg (visoidai 캐러셀 7/10)", url: "https://drive.google.com/file/d/1WzeYlyIkXmQZoD1Yam8Q5YxLiGc20-Gd/view" }],
      drive: { fileId: "1WzeYlyIkXmQZoD1Yam8Q5YxLiGc20-Gd", title: "Screenshot_20261120_120159_Instagram.jpg", modifiedTime: "2026-12-03T06:00:11.949Z" },
    },
    {
      id: "drive-arch-grade-vaulted",
      title: "볼트 천장 실내 틸트 렌즈 색보정",
      en: "Architectural Grade — Nikon D850 + PC Lens Vaulted Spaces",
      cat: "image",
      type: "drive",
      summary: "아치·볼트 천장이 있는 벽돌·석조 실내 렌더를 Nikon D850 + 19mm 시프트 렌즈로 찍은 듯, 수직선은 바로잡고 곡면 질감은 살리는 사진으로 보정한다.",
      when: "지하 공간·아케이드·볼트 천장·벽돌 실내처럼 곡면이 많은 실내 렌더를 다듬을 때.",
      prompt: `Grade the image with the exceptional architectural clarity of the Nikon D850 paired with a 19mm PC NIKKOR perspective-control lens, emphasizing monumental vaulted interiors, organic spatial depth and precise material definition. Preserve corrected vertical lines while maintaining the natural asymmetry and flowing geometry of the architecture. Use warm brick reds, muted terracotta, soft sandstone neutrals and gentle concrete greys. Reveal exceptionally fine masonry textures, subtle mortar joints and smooth tonal transitions between illuminated curves and deep recesses. Allow directional daylight to articulate the sculptural curvature of the vaults without excessive contrast. Maintain realistic exposure, refined sharpness and natural spatial proportions. Avoid artificial HDR, rigid symmetry and dramatic cinematic grading.`,
      tip: "보정할 렌더 이미지를 함께 올린다. PC(시프트) 렌즈 지시 덕분에 세로선이 기울지 않는다. 벽돌이 아니면 색 목록(brick reds, terracotta…)을 실제 재료 색으로 바꾼다.",
      tags: ["이미지", "건축", "렌더", "실내", "색보정"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261120_120205_Instagram.jpg (visoidai 캐러셀 9/10)", url: "https://drive.google.com/file/d/1W24Tvbl-lhfFYHtQdDnG7Y8hPvrSdlOa/view" }],
      drive: { fileId: "1W24Tvbl-lhfFYHtQdDnG7Y8hPvrSdlOa", title: "Screenshot_20261120_120205_Instagram.jpg", modifiedTime: "2026-12-03T06:00:11.895Z" },
    },
    {
      id: "drive-reference-mix-site",
      title: "레퍼런스 3곳 섞어 웹사이트 만들기",
      en: "Reference-Mix Website Brief",
      cat: "coding",
      type: "drive",
      summary: "마음에 드는 사이트 세 곳에서 '이건 A의 스크롤, 저건 B의 전환, 레이아웃은 C'처럼 요소를 하나씩 집어 주고, 내 자료로 사이트를 만들게 하는 브리프.",
      when: "포트폴리오·회사 소개 사이트를 AI에게 맡길 때. 원하는 느낌을 말로 설명하기 어려울 때.",
      prompt: `I like the scroll animation of {{레퍼런스_A_주소}}, the image transitions of {{레퍼런스_B_주소}} and the layout of {{레퍼런스_C_주소}}.

Build the {{사이트_이름_예_my_architecture_studio}} site with all of these assets:
{{자료_목록_예_walk.mp4,_plan.jpg,_living.jpg,_terrace.jpg,_exterior.jpg,_kitchen.jpg}}`,
      tip: "원본은 건축 사무소 사이트를 레퍼런스 세 곳과 자료 6개(영상·평면도·사진)로 만드는 예시였다. 레퍼런스는 주소와 함께 캡처를 붙이면 더 정확하다. 원본 게시물의 할인 홍보 문구와 캡처에 겹친 관계없는 글자는 지웠다.",
      tags: ["코딩", "웹사이트", "레퍼런스", "브리프", "디자인"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261127_083050_Instagram.jpg (ohneis652)", url: "https://drive.google.com/file/d/11otgxaSnmNbz0RNnE2QSlQ7ZfCQeew6q/view" }],
      drive: { fileId: "11otgxaSnmNbz0RNnE2QSlQ7ZfCQeew6q", title: "Screenshot_20261127_083050_Instagram.jpg", modifiedTime: "2026-12-03T06:00:11.817Z" },
    },
    {
      id: "drive-subtle-skin-refresh",
      title: "인물 그대로, 피부·화장만 살짝 화사하게",
      en: "Subtle Skin & Makeup Refresh",
      cat: "image",
      type: "drive",
      summary: "얼굴·머리·옷·자세·구도는 그대로 두고 피부와 화장만 아주 살짝 밝고 맑게 고치는 사진 편집 프롬프트.",
      when: "화질이 무너졌거나 칙칙하게 나온 인물 사진을 자연스럽게 살릴 때.",
      prompt: `Edit this image. Keep the same person: identical face shape, eyes, nose, lips, eyebrows, hairstyle, outfit, pose, framing and background. Change only the skin and makeup, very subtly. Make the person look {{느낌_예_fresh_and_vivid}}: skin slightly brighter and clearer with a {{광채_예_healthy_glow}}.`,
      tip: "원본은 화장이 진한 사진용(fresh and vivid / healthy glow)과 연한 사진용(fresh and naturally radiant / soft, healthy glow) 두 버전이라 빈칸으로 합쳤다. 원본 캡처에는 프롬프트가 중간에 잘려 있고 전문은 댓글로 받는 방식이라, 보이는 부분까지만 담았다. 원본 권장: Nano Banana Pro, 2K 또는 4K, 2:3.",
      tags: ["이미지", "사진 편집", "보정", "인물", "참고 사진"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261201_015701_Instagram.jpg", url: "https://drive.google.com/file/d/1lYQH6SorM5YD70cf2q-3OVouiV-6w2_3/view" }],
      drive: { fileId: "1lYQH6SorM5YD70cf2q-3OVouiV-6w2_3", title: "Screenshot_20261201_015701_Instagram.jpg", modifiedTime: "2026-12-03T06:00:11.669Z" },
    },

    /* ── 12차 (2026-12-03, Prompt-lib 인스타 캡처 최근 37장) ── */
    {
      id: "drive-sketchup-to-photo",
      title: "스케치업 화면을 DSLR 실사 사진으로",
      en: "SketchUp to Realistic Photo",
      cat: "image",
      type: "drive",
      summary: "스케치업·3D 모델 캡처를 구도·형태·재질은 그대로 두고 DSLR로 찍은 듯한 실내 건축 사진으로 바꾼다.",
      when: "인테리어·건축 시안을 고객에게 보여 줄 실사 이미지가 필요할 때. 렌더링 프로그램 없이 모델 캡처만 있을 때.",
      prompt: `Generate this SketchUp reference image into a realistic photo, similar to a DSLR camera photo with ultra HD resolution, without changing the layout, geometry, and material textures in the reference image. Enhance the material texture in the image to be very realistic. Architectural photography of {{공간}}, shot on a professional DSLR camera with a 35mm lens, sharp focus, 8k resolution, photorealistic, high dynamic range. {{빛}}. {{공간_세부}}. Aspect Ratio: {{비율_예_4:5}}

Negative prompt: no changes to camera angle, layout modification, altered geometry, low quality, cartoon, 3d render look, noise, blur, overexposed, dark lighting, missing objects, incorrect proportions`,
      tip: "원본 예시는 주방·식당(헤링본 원목 바닥, 파란·흰 타일, 가죽 캔틸레버 의자, 종이 펜던트 조명)이고 빈칸 기본값으로 남겼다. 내 모델의 가구·재질로 '공간 세부'를 바꿔 쓰면 된다. 같은 게시물에 포르투갈어판이 함께 있었는데 내용이 같아 영어판만 담았다. 부정 프롬프트 칸이 있는 도구는 Negative 부분을 따로 넣는다.",
      tags: ["이미지", "건축", "인테리어", "실사 변환", "참고 사진"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261116_014427_Instagram.jpg", url: "https://drive.google.com/file/d/1gTCotN4XVJenDcFxCIcGNda7avJlOqv9/view" }],
      drive: { fileId: "1gTCotN4XVJenDcFxCIcGNda7avJlOqv9", title: "Screenshot_20261116_014427_Instagram.jpg", modifiedTime: "2026-12-03T06:31:30.709Z" },
    },
    {
      id: "drive-render-camera-look",
      title: "렌더 이미지에 실제 카메라 느낌 입히기",
      en: "Camera Look for Renders",
      cat: "image",
      type: "drive",
      summary: "건축·인테리어 렌더의 구도와 사물은 그대로 두고, 특정 카메라·렌즈·필름으로 찍은 듯한 사진 느낌만 바꾼다.",
      when: "렌더가 너무 CG 같을 때. 같은 장면을 필름·안개·호숫가·저녁 조명 등 다른 분위기로 여러 장 뽑고 싶을 때.",
      prompt: `Photograph shot on {{카메라와_렌즈}}. Keep the composition, architecture, proportions and all objects exactly the same, and change only the photographic look. {{빛과_색감}}. {{분위기}}. {{피할_것}}.`,
      tip: "원본 게시물은 카메라 4가지 프리셋을 같은 틀로 보여 준다. 기본값은 첫 번째(Contax T2 · 90년대 필름)이고, 나머지는 빈칸만 바꾸면 된다.\n· Leica M11, 35mm Summilux f/1.4, thick morning fog — 안개 낀 아침, 옅게 사라지는 원경, 차분한 회색조\n· Fujifilm GFX100 II, GF 45mm f/2.8, calm morning beside a still lake — 파스텔 빛, 거울 같은 수면 반사, 맑고 산뜻함\n· handheld Sony A7C II, 24mm f/1.4, ISO 1600, evening with only the room's lamps on — 램프 빛 웅덩이, 창밖 푸른 저녁, 아늑함\n마지막 '피할 것'(No HDR look, no over-sharpening, no CGI finish 등)은 네 버전 공통이다.",
      tags: ["이미지", "건축", "렌더", "카메라 룩", "필름"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261104_002306_Instagram.jpg", url: "https://drive.google.com/file/d/1jvRS1KtRTyWYV2grwcvZJn41EVAm3arj/view" }],
      drive: { fileId: "1jvRS1KtRTyWYV2grwcvZJn41EVAm3arj", title: "Screenshot_20261104_002306_Instagram.jpg", modifiedTime: "2026-12-03T06:31:31.148Z" },
    },
    {
      id: "drive-video-camera-moves",
      title: "영상 카메라 움직임 10가지 프리셋",
      en: "Top 10 Camera Movement Prompts",
      cat: "image",
      type: "drive",
      summary: "이미지를 영상으로 만들 때 쓰는 카메라 움직임 문장(슬라이드·페디스털·추적·POV·초점 이동·돌리·틸트·회전 등)을 골라 붙인다.",
      when: "AI 영상 도구(이미지 → 영상)에서 건축·제품·풍경 이미지를 자연스럽게 움직이게 하고 싶을 때.",
      prompt: `{{카메라_움직임}} {{카메라_설정}}`,
      tip: "원본은 10가지 프리셋이다. '카메라 움직임' 빈칸을 아래 문장 중 하나로 바꾼다.\n1. 슬라이드: Slide the camera slowly to the left/right, keeping its viewing direction fixed. Create natural parallax between foreground and background. No rotation. Maintain a constant height.\n2. 페디스털: Move the camera slowly straight downward/upward, keeping its viewing direction fixed. No rotation, tilt or zoom.\n3. 피사체 추적: Smooth cinematic tracking shot following the main moving subject. Match its speed and direction, keeping it steadily framed at a consistent distance. Natural motion and realistic background parallax.\n4. 1인칭 걷기: First-person camera moves forward at eye level with gentle up-and-down motion from walking, occasionally looking left and right. Natural, smooth movement. No visible body, hands or arms.\n5. 얕은 심도 클로즈업: Slow cinematic camera movement with very shallow depth of field and smooth focus pull, gradually shifting focus between foreground and background with strong realistic lens bokeh.\n6. 돌리 인/아웃: Slow cinematic dolly-in camera move with natural parallax, smooth motion. / Slow cinematic dolly-out revealing the full scene, smooth motion.\n7. 카메라 설정: Cinematic shot on ARRI ALEXA 35, with 14mm lens at 1/22. Natural color and realistic depth of field. (다른 움직임과 함께 붙여 쓴다)\n8. 틸트 업/다운: Slowly angle the camera upward/downward to reveal more of the scene above/below. Keep the camera position locked, with no travel or zoom.\n9. 사람 타임랩스: Fast timelapse movie. People are walking around this space and having fun. Add camera movement.\n10. 회전: Camera slowly arcs to the left/right around the main subject, keeping it centered. Maintain a constant height and distance.\n원본 게시물의 도구 홍보 문구는 뺐다.\n그 밖에 영상 프롬프트에 이름만 넣어도 통하는 카메라 용어(다른 캡처 두 묶음에서 합침): Pan, Truck, Tilt, Pedestal, Orbit, Dolly zoom, Tracking, Leading shot, Handheld, Stabilized, FPV drone, Whip pan, Dutch angle, Rack focus, Static shot, Crash zoom, POV, Slow motion, Speed ramp, Time-lapse, Freeze frame. 장면 전환: Jump cut, Match cut, Smash cut, Cross dissolve, Wipe, J-cut/L-cut.",
      tags: ["영상", "카메라 무브", "이미지 투 비디오", "건축", "프리셋"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261103_053803_Instagram.jpg 외", url: "https://drive.google.com/file/d/1e-z1ZuI4c2RIpBz5sCI0kMMStLUnQGdm/view" }],
      drive: { fileId: "1e-z1ZuI4c2RIpBz5sCI0kMMStLUnQGdm", title: "Screenshot_20261103_053803_Instagram.jpg", modifiedTime: "2026-12-03T06:31:32.448Z" },
    },

    /* ── 13차 (2026-12-03, Prompt-lib 인스타 캡처 나머지 89장) ── */
    {
      id: "drive-editorial-model-test",
      title: "꾸밈없는 패션 모델 테스트 컷",
      en: "Natural Fashion Model Test Portrait",
      cat: "image",
      type: "drive",
      summary: "보정 없는 피부결과 은은한 혈색을 살린 패션 에디토리얼 인물 사진. 얼굴·피부·머리를 문단별로 정해 원하는 인물상을 만든다.",
      when: "가상 모델 캐스팅 시안, 룩북·화보 콘셉트 시험, '플라스틱 AI 피부'가 아닌 사실적인 인물 사진이 필요할 때.",
      prompt: `초고해상도 포토리얼리스틱 내추럴 패션 에디토리얼 포트레이트, {{모델}}. 전형적인 상업적 미인형보다 절제되고 지적인 분위기와 조용한 존재감을 가진 자연스러운 에디토리얼 페이스.

{{얼굴과_이목구비}}

{{피부톤}}

피부를 매끈하게 보정하지 않고 미세한 모공, 솜털, 눈 밑의 자연스러운 음영, 작은 색 변화와 피부결을 사실적으로 표현한다. 플라스틱 같은 AI 피부, 과도한 뷰티 리터칭, 지나친 저채도와 회색빛 피부 표현은 배제한다.

{{헤어}} 메이크업은 거의 하지 않은 듯한 no-makeup look.

전체적으로 quiet beauty, understated elegance, intelligent expression, subtle androgynous beauty가 공존하는 현대적인 패션 에디토리얼. 전체 색감은 크림 화이트와 뉴트럴 베이지를 기반으로 절제하되, 피부의 혈색과 입술의 자연스러운 컬러는 죽이지 않고 선명하게 유지한다.

Camera: Hasselblad 500C/M
Lens: Zeiss Planar 80mm f/2.8 C
Settings: f/2.8, ISO 200, 1/160s
Lighting: {{조명_예_Soft_directional_natural_side_light,_gentle_luminous_highlights}}
Color Temperature: 5100K, neutral-warm complexion, subtle peach-pink undertone, no yellow cast, no grayish skin
Aspect Ratio: 3:4
Style: Contemporary fashion editorial, natural model test, realistic raw skin texture, healthy luminous complexion, subtle vivid skin tones, quiet beauty, minimal retouching`,
      tip: "원본 게시물은 같은 틀로 인물만 바꾼 7가지 버전이라 얼굴·피부·머리를 빈칸으로 합쳤다. 기본값은 첫 번째(긴 타원형 얼굴, 무쌍에 가까운 눈, 긴 생머리). 다른 버전: 짧은 곱슬머리(카메라만 Canon R5), 둥근 단발, 스트로베리 블론드 머리와 회청색 눈, 각진 턱의 정면 컷, 세이지 그린 눈과 흰 피부, 미소 띤 둥근 얼굴. 피부를 매끈하게 하지 말라는 문단과 '회색빛 피부 금지'가 이 프롬프트의 핵심이니 지우지 않는다.",
      tags: ["이미지", "인물", "패션", "화보", "피부 질감"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260922_001920_Instagram.jpg", url: "https://drive.google.com/file/d/1saGf5MnBTd2W_ASttOzl8u3mQM_9dGU4/view" }],
      drive: { fileId: "1saGf5MnBTd2W_ASttOzl8u3mQM_9dGU4", title: "Screenshot_20260922_001920_Instagram.jpg", modifiedTime: "2026-12-03T06:38:49.833Z" },
    },
    {
      id: "drive-render-sky-weather",
      title: "렌더 하늘·날씨 바꾸기",
      en: "Render Weather & Sky Change",
      cat: "image",
      type: "drive",
      summary: "건축 렌더나 사진의 건물·구도는 그대로 두고 하늘과 날씨, 빛만 바꿔 분위기를 새로 만든다.",
      when: "같은 렌더를 비 갠 뒤·황금빛 오후·흐린 황혼·안개 낀 가을처럼 여러 분위기로 보여 주고 싶을 때.",
      prompt: `Change only the sky, weather and lighting of this image. Keep the composition, architecture, materials and all objects exactly the same.

{{하늘과_날씨}}`,
      tip: "원본은 하늘 묘사만 있는 프롬프트라, 렌더에 쓸 수 있게 첫 줄(하늘·날씨·빛만 바꾸고 나머지는 유지)을 덧붙였다. 기본값은 비 갠 뒤 무지개 하늘이다. 같은 게시물의 다른 프리셋: 맑은 황금빛 오후, 흐린 황혼, 안개 낀 가을 아침, 가을비. 하늘색만이 아니라 빛의 방향·온도와 그림자까지 함께 적어야 건물에 떨어지는 빛이 어울린다.",
      tags: ["이미지", "건축", "렌더", "날씨", "하늘"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260926_193947_Instagram.jpg", url: "https://drive.google.com/file/d/1LBoB4mrjz4EKBcbLV7i-YT0xOyiWH13t/view" }],
      drive: { fileId: "1LBoB4mrjz4EKBcbLV7i-YT0xOyiWH13t", title: "Screenshot_20260926_193947_Instagram.jpg", modifiedTime: "2026-12-03T06:37:03.791Z" },
    },
    {
      id: "drive-ad-magazine-version",
      title: "인테리어 사진을 잡지 화보 버전으로",
      en: "Magazine Version of This Room",
      cat: "image",
      type: "drive",
      summary: "방 사진 한 장을 올리고 한 줄로 '인테리어 잡지 화보' 버전을 만든다. 원하는 소품·빛을 끝에 덧붙인다.",
      when: "평범한 실내 사진을 고급 화보처럼 바꿔 스타일링 방향을 잡을 때. 고객에게 '이렇게 꾸밀 수 있다'를 빠르게 보여 줄 때.",
      prompt: `Show me the {{잡지_스타일_예_high-end_interior_design_magazine}} version of this image, no letters, no titles, no logo. {{추가_지시_예_Warm_lighting,_fluffy_white_rug,_red_carpet}}`,
      tip: "원본은 'show me the AD version'(유명 건축·인테리어 잡지 화보 느낌)이라는 짧은 한 줄이다. 잡지 이름을 그대로 써도 통한다. 글자·제목·로고를 빼라는 부분이 있어야 잡지 표지처럼 글씨가 박히지 않는다. 같은 게시물의 다른 예: 'Morning lighting'만 덧붙인 버전(합침).",
      tags: ["이미지", "인테리어", "화보", "스타일링", "참고 사진"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260928_120741_Instagram.jpg", url: "https://drive.google.com/file/d/1AfVwVXYO5XBPeEXzIRxdiHRnfMIRRbZT/view" }],
      drive: { fileId: "1AfVwVXYO5XBPeEXzIRxdiHRnfMIRRbZT", title: "Screenshot_20260928_120741_Instagram.jpg", modifiedTime: "2026-12-03T06:36:10.168Z" },
    },
    {
      id: "drive-room-renovation-video",
      title: "빈 방이 완성되는 리노베이션 영상 (10초)",
      en: "Luxury Room Renovation Timelapse Video",
      cat: "image",
      type: "drive",
      summary: "콘크리트 빈 방이 배선·미장·바닥·가구·조명 순서로 완성되는 과정을 카메라 한 바퀴 회전 속에 담는 10초 영상.",
      when: "인테리어 시공 홍보 영상, 비포·애프터를 한 컷으로 보여 주는 릴스, 리노베이션 제안 발표.",
      prompt: `Create a 10-second ultra-photorealistic luxury interior renovation video, 16:9, following the reference storyboard. ONE EXACT SAME ROOM throughout, preserving identical windows, walls, dimensions and proportions. One continuous smooth clockwise 360° orbit, 24mm lens, no cuts or camera jumps.
0-1s: empty raw concrete room, rough floor, exposed wires, cold daylight.
1-2s: electrical wiring, sockets and ceiling infrastructure rapidly install.
2-3s: raw concrete walls progressively become smooth finished plaster.
3-4s: premium wide-plank oak flooring rapidly assembles board-by-board across the floor.
4-5s: natural stone, smoked-oak panels, ceiling finishes and recessed lighting channels assemble.
5-6s: custom smoked-oak cabinetry, shelving and stone built-ins lock into place.
6-7s: luxury furniture enters with realistic physical motion and settles into position: sculptural cream bouclé sofa, cognac leather lounge chairs, monolithic travertine coffee table, oversized wool rug and side tables.
7-8s: floor-to-ceiling curtains fall into place, pendant lights descend, artwork, cushions, ceramics, books and greenery arrive.
8-9s: warm 2700K architectural lighting switches on progressively as daylight becomes golden-hour ambience.
9-10s: complete the orbit and reveal the breathtaking finished SAME ROOM, high-end design-magazine-level luxury, warm ivory, travertine, smoked oak, walnut, taupe and cognac palette, premium designer furniture, sophisticated restrained styling, photorealistic materials, realistic gravity, reflections and shadows.
No cuts, people, text, logos, portals, magic, sci-fi, architecture changes, cheap furniture, excessive gold or distorted objects.`,
      tip: "원본은 Gemini 영상 생성용이고, 단계별 장면을 그린 스토리보드 이미지를 함께 올린다(없으면 첫 줄의 'following the reference storyboard'를 지운다). 1초 단위 타임라인과 '같은 방, 컷 없이 한 바퀴'라는 고정 조건이 핵심이다. 6~9초의 가구·마감재·색을 바꾸면 다른 스타일 방이 된다. 원본의 잡지 이름은 일반 표현으로 바꿨다.",
      tags: ["영상", "인테리어", "리노베이션", "타임라인", "Gemini"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260928_121009_Instagram.jpg", url: "https://drive.google.com/file/d/1itFG9KfqkjP1OIVw5qaWdaGt60x6R9-X/view" }],
      drive: { fileId: "1itFG9KfqkjP1OIVw5qaWdaGt60x6R9-X", title: "Screenshot_20260928_121009_Instagram.jpg", modifiedTime: "2026-12-03T06:36:10.066Z" },
    },
    {
      id: "drive-arch-joinery-detail",
      title: "가구·목공 상세 설계 요청",
      en: "Joinery Reference → Detailing Study",
      cat: "planning",
      type: "drive",
      summary: "참고 이미지와 실측 치수로 붙박이 가구·목공 설계(모듈, 도면, 단면, 내부 칸 나누기)와 부품 목록을 만들게 한다.",
      when: "주방·수납장·붙박이 가구를 제작소에 넘기기 전, 설계안과 확인할 사항을 정리할 때.",
      prompt: `Develop a joinery design from the references and verified dimensions, proposing modules, views, sections, and internal divisions. Respect the specified materials, thicknesses, site constraints, and equipment specifications; identify any pending decisions. Deliver a PDF and a preliminary parts list for validation before fabrication.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청 6개 중 하나. 파일(PDF·도면)을 실제로 만들어 주는 AI(파일 생성·코드 실행이 되는 도구)에서 쓴다. 참고 사진, 실측 치수, 자재·두께, 넣을 가전 규격을 같이 올릴수록 좋다. '정해지지 않은 결정을 찾아 달라'는 부분 덕분에 빠진 정보를 되물어 준다.",
      tags: ["건축", "가구 설계", "목공", "도면", "에이전트"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211346_Instagram.jpg", url: "https://drive.google.com/file/d/1B3mIi71MLQJMKTWSvN1SJEcs-FCM0jcx/view" }],
      drive: { fileId: "1B3mIi71MLQJMKTWSvN1SJEcs-FCM0jcx", title: "Screenshot_20260929_211346_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.511Z" },
    },
    {
      id: "drive-arch-model-sections",
      title: "3D 모델에서 단면도·입면도 뽑기",
      en: "3D Model → Sections",
      cat: "planning",
      type: "drive",
      summary: "첨부한 3D 모델에서 정해 준 단면과 입면을 축척에 맞춰 정투상으로 뽑아 PDF와 벡터 도면으로 받는다.",
      when: "모델은 있는데 발표·검토용 단면도·입면도가 필요할 때.",
      prompt: `Extract the specified sections and elevations from the attached model using orthographic projection at the requested scale. Distinguish cut elements from elements in view, include available levels, and preserve the geometry. Deliver a PDF and vector drawings, checking their consistency with the model.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청. 3D 파일을 읽고 도면 파일을 만들 수 있는 AI에서 쓴다. 어느 위치의 단면(A-A, B-B 등)인지와 축척(1:50, 1:100)을 함께 적어 준다. '잘린 부분과 보이는 부분을 구분'이 있어야 단면도 선 굵기가 제대로 나온다.",
      tags: ["건축", "단면도", "입면도", "도면", "에이전트"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211350_Instagram.jpg", url: "https://drive.google.com/file/d/15L_AWpkaYryqlq-5RY_a9DxfEvKh4SbV/view" }],
      drive: { fileId: "15L_AWpkaYryqlq-5RY_a9DxfEvKh4SbV", title: "Screenshot_20260929_211350_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.436Z" },
    },
    {
      id: "drive-arch-plans-to-3d",
      title: "평면도로 3D 주택 모델 만들기",
      en: "Floor Plans → 3D House",
      cat: "planning",
      type: "drive",
      summary: "평면·단면·입면 도면을 서로 맞춰 보며 층별로 정리된 3D 모델과 확인용 미리보기 이미지를 받는다.",
      when: "2D 도면만 있는 집을 입체로 확인하고 싶을 때. 모델링 전에 도면끼리 어긋난 곳을 찾고 싶을 때.",
      prompt: `Turn the attached drawings into a 3D model, respecting dimensions, levels, walls, openings, and roof geometry. Cross-check floor plans, sections, and elevations, and organize the model by floor. Ask for any missing essential dimensions and deliver the model in a supported format, with preview images for verification.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청. 3D 파일을 만들 수 있는 AI에서 쓴다. '빠진 치수는 물어보라'는 문장이 있어 멋대로 지어내는 걸 막는다. 받고 싶은 파일 형식(예: .skp, .obj, .ifc)을 끝에 적어 두면 좋다.",
      tags: ["건축", "3D 모델", "평면도", "도면", "에이전트"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211355_Instagram.jpg", url: "https://drive.google.com/file/d/1C1hnxKwkHxJiJkq-yEOW_1tUfcUBvLeZ/view" }],
      drive: { fileId: "1C1hnxKwkHxJiJkq-yEOW_1tUfcUBvLeZ", title: "Screenshot_20260929_211355_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.386Z" },
    },
    {
      id: "drive-arch-sketch-to-plan",
      title: "손 스케치를 계획 평면·매스로",
      en: "Sketch → Preliminary Design",
      cat: "planning",
      type: "drive",
      summary: "손으로 그린 건축 스케치를 설계 의도는 살린 채 계획 평면과 매스 모델로 발전시키고, 가정한 것을 따로 밝히게 한다.",
      when: "콘셉트 스케치를 계획설계 단계로 넘길 때. 대지·필요 실·조건을 정리해 첫 안을 빠르게 볼 때.",
      prompt: `Develop the attached sketch into a preliminary floor plan and massing model, respecting the site dimensions, required spaces, and stated constraints. Preserve the design intent, identify your assumptions, and deliver the floor plan as a PDF with perspective views of the proposal.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청. 원본 결과물은 스케치를 읽고 '받은 참고 → 해석한 안 → 확정/미정 항목'으로 나눈 보드였다. 대지 크기, 필요한 실과 면적, 높이 제한 같은 조건을 같이 적을수록 쓸 만한 안이 나온다.",
      tags: ["건축", "스케치", "계획설계", "매스", "에이전트"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211402_Instagram.jpg", url: "https://drive.google.com/file/d/11xnRbzyTM30u0SqEKif3mZW-QWsPyZBS/view" }],
      drive: { fileId: "11xnRbzyTM30u0SqEKif3mZW-QWsPyZBS", title: "Screenshot_20260929_211402_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.338Z" },
    },
    {
      id: "drive-arch-room-proposals",
      title: "방 사진으로 리노베이션 시안 2개",
      en: "Room Photo Renovation Proposals",
      cat: "image",
      type: "drive",
      summary: "지금 방 사진을 올리면 구도·비율·창문과 고정 요소는 그대로 두고 재료·색·가구만 바꾼 시안 두 개를 만든다.",
      when: "리모델링 상담 전 방향을 고를 때. 참고 이미지 분위기를 내 방에 입혀 보고 싶을 때.",
      prompt: `Create two visual proposals for the photographed space, varying materials, colors, and furniture according to the references. Preserve the framing, proportions, openings, and fixed elements unless changes are explicitly authorized.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청. 방 사진과 원하는 분위기의 참고 이미지를 함께 올린다. '허락하지 않으면 창·문·고정 요소는 바꾸지 말라'는 조건 덕분에 실제로 시공 가능한 시안이 나온다.",
      tags: ["이미지", "인테리어", "리노베이션", "시안", "참고 사진"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211407_Instagram.jpg", url: "https://drive.google.com/file/d/1sM2ZcjpXsDj77IclblFcyvy3MARWA7Ex/view" }],
      drive: { fileId: "1sM2ZcjpXsDj77IclblFcyvy3MARWA7Ex", title: "Screenshot_20260929_211407_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.281Z" },
    },
    {
      id: "drive-arch-furniture-layout",
      title: "빈 평면도에 가구 배치안 만들기",
      en: "Empty Floor Plan Layout Options",
      cat: "planning",
      type: "drive",
      summary: "빈 평면도와 가구 치수를 주면 벽·기둥·창·설비는 그대로 두고 동선·문 열림·수납 접근을 확인한 배치안들을 장단점과 함께 받는다.",
      when: "이사·입주 전 가구 배치를 정할 때. 몇 가지 안을 비교해 고객과 상의할 때.",
      prompt: `Create the layout for the attached floor plan using the supplied furniture and dimensions. Preserve walls, columns, openings, and fixed services; check circulation, door swings, and cabinet access. Deliver the plans as a PDF with the advantages and limitations of each option.`,
      tip: "건축 AI 에이전트 소개 게시물의 예시 요청. 원본 결과물은 안마다 통로 폭(0.9m·0.8m·0.7m)을 표시한 평면이었다. 가구 목록과 치수, 꼭 지킬 통로 폭을 같이 적는다. 몇 개 안을 원하는지(예: 3안) 덧붙이면 비교가 쉽다.",
      tags: ["건축", "가구 배치", "평면도", "동선", "에이전트"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20260929_211411_Instagram.jpg", url: "https://drive.google.com/file/d/1IV6vSbV32k2DvjZdE14OQXGE2TBrFmTb/view" }],
      drive: { fileId: "1IV6vSbV32k2DvjZdE14OQXGE2TBrFmTb", title: "Screenshot_20260929_211411_Instagram.jpg", modifiedTime: "2026-12-03T06:35:39.167Z" },
    },
    {
      id: "drive-arch-render-to-elevation",
      title: "렌더 이미지를 치수 넣은 실내 입면도로",
      en: "Render → Dimensioned Interior Elevation",
      cat: "image",
      type: "drive",
      summary: "실내 렌더 한 장을 치수선·레벨·재료 표기가 들어간 흑백 정면 입면도 도판으로 바꾼다.",
      when: "렌더만 있고 도면이 없을 때, 제작·견적 상담용 입면 스터디가 필요할 때.",
      prompt: `Turn the attached image into a detailed frontal interior elevation sheet. Preserve the apparent layout and proportions of the furniture, openings, lighting and fixtures.

Add overall and partial dimensions in millimeters, extension lines, level markers and material callouts in English. Use black and gray linework on a white background, with subtle hatching and a clear line-weight hierarchy.

Use supplied measurements. For a demonstration without a measured survey, propose consistent illustrative dimensions and write "Illustrative study - verify measurements." Check that the dimensions add up and keep the project elements.`,
      tip: "렌더 이미지를 꼭 첨부한다. 실측값이 있으면 같이 주고, 없으면 AI가 그럴듯한 치수를 지어내되 '참고용 — 실측 확인 필요' 문구를 넣게 되어 있다. 생성된 치수는 그대로 시공에 쓰지 말고 확인용으로만 본다.",
      tags: ["이미지", "건축", "입면도", "도면", "렌더"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261024_042500_Instagram.jpg", url: "https://drive.google.com/file/d/1v2JZfEAixQxv_iDUKfRFUm-ilc8nRHoP/view" }],
      drive: { fileId: "1v2JZfEAixQxv_iDUKfRFUm-ilc8nRHoP", title: "Screenshot_20261024_042500_Instagram.jpg", modifiedTime: "2026-12-03T06:31:34.374Z" },
    },
    {
      id: "drive-video-recast-character",
      title: "영상 속 인물 한 명만 바꾸기",
      en: "Recast One Character in a Video",
      cat: "image",
      type: "drive",
      summary: "기준 영상의 장소·카메라·컷·타이밍은 그대로 두고, 등장인물 한 명만 참고 사진 속 인물로 바꾼다.",
      when: "직접 찍은 영상의 배우를 다른 인물(본인·동의한 모델)로 바꿔 시안을 만들 때.",
      prompt: `RECAST ONE CHARACTER, WHOLE VIDEO: Replace {{바꿀_인물_예_the_girl}} in the driving video with the woman from @image1. Take ONLY her face, hair and body from @image1. IGNORE her clothes in @image1 completely. She is the only person replaced, and she is the same woman in every single frame, from 0s to the end, across all {{컷_수_예_15}} cuts. Everything else is copied exactly from the driving video: every location, background, crowd, camera crew, light, camera move, cut and timing.`,
      tip: "원본은 Seedance 2.5용이고 캡처에서 프롬프트가 'timing and body…'에서 잘려 있어 보이는 데까지만 담았다. 바꿀 인물이 남성이면 'the woman'을 'the man'으로 바꾼다. 본인 사진이나 동의받은 사람 사진만 쓴다 — 실존 인물을 몰래 합성하면 초상권·딥페이크 문제가 된다.",
      tags: ["영상", "인물 교체", "Seedance", "참고 사진"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261004_204814_Instagram.jpg", url: "https://drive.google.com/file/d/1temsHhJeD-9E0g4oW7HMGlLQvX3JZv0b/view" }],
      drive: { fileId: "1temsHhJeD-9E0g4oW7HMGlLQvX3JZv0b", title: "Screenshot_20261004_204814_Instagram.jpg", modifiedTime: "2026-12-03T06:31:35.468Z" },
    },
    {
      id: "drive-popup-menu-video",
      title: "메뉴판에서 미니어처가 솟아오르는 영상",
      en: "3D Popup Menu Board Video",
      cat: "image",
      type: "drive",
      summary: "가게 메뉴판 위로 카메라가 지나가면 메뉴마다 손으로 만든 듯한 미니어처 음식이 팝업처럼 솟아오르는 10초 광고 영상.",
      when: "음식점·카페 메뉴 홍보 릴스, 매장 디스플레이 영상, 신메뉴 소개.",
      prompt: `Cinematic close-up video of a luxury miniature {{가게_예_pizza_shop}} display board.
As the camera slowly glides across the board, each item transforms into a realistic handcrafted miniature 3D popup emerging seamlessly from the surface.
The camera smoothly transitions focus between:
{{메뉴}}
Technical: 10 seconds, 16:9, {{분위기_예_warm_golden_trattoria_mood_at_night}}, smooth slow-motion reveal camera motion, slow zoom out, no jump cuts.`,
      tip: "메뉴는 '이름 — 가격 (솟아오를 때 움직임)' 형식으로 3~4개가 적당하다. 괄호 안 움직임(치즈가 끓어오름, 바질 잎이 내려앉음)이 있어야 팝업이 살아 보인다. 원본 문서의 Technical 줄 일부가 깨져 있어 뜻이 통하게 정리했다.",
      tags: ["영상", "음식", "메뉴", "미니어처", "광고"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261005_170320_Docs.jpg", url: "https://drive.google.com/file/d/1qWzENcTVMRGwHNHPza8OmFJLxamYXTOE/view" }],
      drive: { fileId: "1qWzENcTVMRGwHNHPza8OmFJLxamYXTOE", title: "Screenshot_20261005_170320_Docs.jpg", modifiedTime: "2026-12-03T06:31:35.418Z" },
    },
    {
      id: "drive-arch-image-prompt-blocks",
      title: "건축 이미지 프롬프트 네 덩어리 공식",
      en: "Architecture Image Prompt in Blocks",
      cat: "image",
      type: "drive",
      summary: "건축 AI 이미지를 '대상 → 재료 → 빛 → 카메라' 순서로 짧게 적는 틀. 어색한 렌더를 줄이는 기본기.",
      when: "건축·인테리어 이미지를 처음 뽑을 때, 결과가 어색해 프롬프트를 다시 짤 때.",
      prompt: `Architectural visualization. Subject: {{대상_예_3-story_retail_building,_corner_lot}}. Materials: {{재료_예_exposed_concrete,_glass_curtain_wall}}. Light and time: {{빛_예_dusk}}. Camera: {{카메라_예_eye-level_view,_35mm}}. --ar {{비율_예_16:9}}`,
      tip: "원본은 건축 AI 뉴스레터의 6장짜리 안내다. 요점: ① 건물 유형과 규모를 먼저 ② '따뜻한 느낌' 같은 기분이 아니라 재료 이름을 쓴다 ③ 시간대·날씨를 적는다 ④ 보는 위치와 화각을 적는다. 고칠 때는 한 번에 하나만 바꾸고, 원치 않는 것은 --no, 비교할 때는 --seed를 고정한다. 빛과 재료를 조합해 여러 안(예: 6안)을 한 번에 뽑아 비교하면 방향 잡기가 쉽다. --ar·--no·--seed는 미드저니식 표기라, 다른 도구에서는 문장으로 풀어 쓴다.",
      tags: ["이미지", "건축", "프롬프트 작성법", "렌더"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261006_044013_Instagram.jpg", url: "https://drive.google.com/file/d/1Du6vXnAwA1HSrr8OaTINcAfV6Vu3zezv/view" }],
      drive: { fileId: "1Du6vXnAwA1HSrr8OaTINcAfV6Vu3zezv", title: "Screenshot_20261006_044013_Instagram.jpg", modifiedTime: "2026-12-03T06:31:35.290Z" },
    },
    {
      id: "drive-rainy-duel-short-film",
      title: "비 오는 밤 검객 결투 단편 (30초)",
      en: "Rainy Night Sword Duel Short Film",
      cat: "image",
      type: "drive",
      summary: "참고 이미지 3장(두 검객·마당)을 묶어, 초 단위 타임라인으로 30초짜리 실사풍 시대극 결투 장면을 만든다.",
      when: "캐릭터 일관성을 지키며 긴 액션 영상을 뽑고 싶을 때. 시간대·장소·결말을 고정하는 영상 프롬프트 구조를 배울 때.",
      prompt: `Generate a complete 30-second, 16:9, 24fps, cinematic hyper-realistic live-action period drama: a rainy night final sword duel.

[Reference Binding] Strictly keep consistency with the three reference images.
Image 1 defines the ronin: adult man, long black hair tied up, heavy bangs covering most of his eyes, a single katana.
Image 2 defines the swordswoman: young adult woman, a single katana.
Image 3 defines the only location: a rainy night traditional Japanese courtyard, old stone pavement, shallow puddles, old wooden corridor, wooden pillars and doors, stone lanterns, low fences, warm lanterns. Never indoors.

[Night Only] Constant night rain: deep blue-black sky, warm lantern light, low-light rain curtains, reflections on wet stones. No daytime, dawn, dusk or sunlight.

[Style] Hyper-realistic film quality, widescreen, realistic low-light exposure, wet skin and clothing, realistic motion blur, fine film grain, soft bokeh that keeps the courtyard readable. Rain affects every movement: splashes on each step, water trails when sliding, wet hair clinging to faces, droplets flung from the blade.

[Characters] The ronin is mature, silent and imposing, face mostly hidden, head slightly lowered, extremely economical movement. The swordswoman is highly skilled, fast and precise — an equal, dangerous opponent until the final clash.

[Movement] Not a sword demonstration. Every attack truly enters the opponent's line; survive with minimal upper-body dodges, angle changes and footwork. No prolonged blade locks, no sword pushing, no X-shaped clashes. NO SLOW MOTION.

0-5s: Already in high-speed combat. She slashes at his upper body; he slips the blade by centimeters and counters; she changes line and re-enters.
5-8s: After a final cross-pass they slide apart on the wet stones, turn and face each other.
8-18s: Final buildup. He sinks into a low, compressed, forward-leaning stance, bangs hiding his eyes, hand near the hilt. She stands lighter and straighter, blade locked on him, a faint excited smile. Low-angle, slowly approaching camera with brief inserts of footsteps, grips and raindrops.
18-20s: Both strike almost at once; he draws, slides and slashes in one low step.
20-24s: High-speed exchange; he evades with minimal shifts and lands one clean slash. Her dark coat tears. He slides to balance and calmly sheathes his sword.
24-26s: Camera shifts to her: a delayed loss of balance — one step forward, then she kneels in the rain, katana still in hand.
26-30s: He turns and walks back. Over-the-shoulder shot: she looks up, tired but dignified, and whispers in Japanese "Todome wo sashite..." ("Finish it..."). His hand slowly approaches the hilt. Rain continues. CUT TO BLACK.

[Plot Lock] The film ends exactly there. No other characters or interruptions.`,
      tip: "원본은 Lovart용으로 훨씬 길고, 유명 애니메이션 캐릭터 이름과 이미지 주소가 들어 있어 '떠돌이 무사·여검객'으로 바꾸고 줄였다. 구조(참고 이미지 묶기 → 시간대 고정 → 스타일 → 인물 → 움직임 원칙 → 초 단위 장면 → 결말 고정)는 그대로다. 참고 이미지 3장(두 인물 캐릭터 시트, 장소)을 먼저 만들어 두면 일관성이 크게 좋아진다.",
      tags: ["영상", "액션", "단편 영화", "타임라인", "캐릭터 일관성"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261007_234512_Instagram.jpg", url: "https://drive.google.com/file/d/12YRRvLmnZvQJnltP35v5rjWOrmM3BeAU/view" }],
      drive: { fileId: "12YRRvLmnZvQJnltP35v5rjWOrmM3BeAU", title: "Screenshot_20261007_234512_Instagram.jpg", modifiedTime: "2026-12-03T06:31:35.071Z" },
    },
    {
      id: "drive-masterplan-to-aerial",
      title: "손그림 배치도를 3D 조감도로",
      en: "Hand-drawn Master Plan → 3D Aerial",
      cat: "image",
      type: "drive",
      summary: "손으로 그린 단지 배치도의 건물 위치·길·조경·수공간을 그대로 지키면서 실사 3D 조감도로 바꾼다.",
      when: "리조트·단지 계획 스케치를 발표·공모전용 조감도로 빠르게 보여 줄 때.",
      prompt: `Create an ultra-realistic 3D architectural visualization from the uploaded hand-drawn {{시설_예_resort}} master plan. Preserve the layout, proportions, building positions, pathways, landscape zones, water bodies, roads, and all other elements exactly as shown in the sketch, while transforming it into a professionally designed {{완성_모습_예_luxury_resort}}. Generate a high-quality bird's-eye/isometric aerial view that clearly showcases the entire property in realistic 3D. Use {{건축과_조경_예_modern_resort_architecture_with_premium_materials,_lush_tropical_landscaping}}, detailed trees, gardens, pools, water features, natural terrain, soft lighting, realistic shadows, and cinematic depth. The render should look like it was created in professional architectural visualization software, with photorealistic textures, accurate scale, high-detail modeling, and natural colors. Maintain the original site planning from the hand-drawn sketch without altering the design, and focus on creating an elegant presentation suitable for an architectural competition or client presentation. 8K resolution, hyper-realistic, photorealistic, ultra-detailed, architectural visualization, drone-style aerial perspective, global illumination, ray-traced lighting, premium quality.`,
      tip: "원본은 리조트 배치도 예시라 기본값으로 남겼다. 학교·주거 단지·공원이면 시설과 완성 모습, 건축·조경 빈칸만 바꾼다. 배치도의 글씨(건물 이름·번호)는 결과에서 사라질 수 있다.",
      tags: ["이미지", "건축", "배치도", "조감도", "스케치"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261010_232754_Instagram.jpg", url: "https://drive.google.com/file/d/1TlSPVr_08RdglF-EiIhSVrpaO2ErClni/view" }],
      drive: { fileId: "1TlSPVr_08RdglF-EiIhSVrpaO2ErClni", title: "Screenshot_20261010_232754_Instagram.jpg", modifiedTime: "2026-12-03T06:31:35.017Z" },
    },
    {
      id: "drive-model-material-mood",
      title: "3D 모델에 재료·빛 분위기 입히기",
      en: "Material & Light Mood for a 3D Model",
      cat: "image",
      type: "drive",
      summary: "흰 3D 모델 캡처에 재료·마감, 빛이 드는 방식, 소품을 문장으로 지정해 완성된 렌더처럼 만든다.",
      when: "형태만 잡은 모델(스케치업·라이노 등)을 재질 없이 바로 분위기 렌더로 보고 싶을 때.",
      prompt: `Use {{재료와_마감}}. Add {{빛}}. {{소품과_디테일}}. Keep the mood {{분위기_예_calm,_refined_and_naturally_warm}} without yellow or orange colour casting.`,
      tip: "3D 모델 캡처를 함께 올린다. 기본값은 원본의 욕실 예시(트래버틴, 브론즈 수전, 라임워시 벽, 중정 나무 그림자)다. 같은 게시자의 향수 공방 예시도 같은 틀(재료 → 빛 → 소품 → 분위기)이라 합쳤다. '노란·주황 색 끼지 않게'는 따뜻한 빛을 넣을 때 생기는 색 틀어짐을 막는다.",
      tags: ["이미지", "건축", "렌더", "재질", "3D 모델"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261024_134516_Instagram.jpg", url: "https://drive.google.com/file/d/1q0sFXnm4ordHvKAfc7MpqZJTg07jCgpE/view" }],
      drive: { fileId: "1q0sFXnm4ordHvKAfc7MpqZJTg07jCgpE", title: "Screenshot_20261024_134516_Instagram.jpg", modifiedTime: "2026-12-03T06:31:34.295Z" },
    },
    {
      id: "drive-video-emotion-acting",
      title: "영상 인물 감정 연기 연출",
      en: "Emotion Direction for Video Characters",
      cat: "image",
      type: "drive",
      summary: "영상 속 인물의 감정을 '눈썹·입·코·목·머리'의 움직임으로 묘사해 과장되지 않은 연기를 끌어낸다.",
      when: "AI 영상에서 표정이 밋밋하거나 어색할 때. 분노·혐오·울음 같은 감정 장면을 만들 때.",
      prompt: `{{인물_예_Close-up_of_the_woman_in_the_image}}. Performance: {{감정_연기}} Realistic, physically grounded acting, no cartoonish exaggeration.`,
      tip: "원본은 Seedance 2.5 감정 연기 영상 25개 라이브러리다. 앞의 인물 칸과 끝의 '과장 없는 사실적 연기' 문장은 붙여 쓰기 쉽게 덧붙였다. 감정 이름 대신 얼굴 근육의 움직임과 '그 표정을 유지한다'로 끝내는 것이 요령. 기본값은 혐오(Disgust). 분노(Rage): The eyebrows slam down and inward, the upper lip peels back from the teeth, the nostrils flare, the neck tendons tighten, and the head pushes forward. The snarl holds… (캡처에서 뒷부분이 잘림). 울음(Crying)은 캡처에서 대부분 가려져 담지 못했다.",
      tags: ["영상", "감정", "연기", "표정", "Seedance"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261028_223832_Instagram.jpg", url: "https://drive.google.com/file/d/1xYHaJ94qHUn1Bf5Sb6T4ozAMb0_oEPnA/view" }],
      drive: { fileId: "1xYHaJ94qHUn1Bf5Sb6T4ozAMb0_oEPnA", title: "Screenshot_20261028_223832_Instagram.jpg", modifiedTime: "2026-12-03T06:31:34.206Z" },
    },
    {
      id: "drive-maps-to-aerial",
      title: "지도 위성 캡처를 실사 항공사진으로",
      en: "Map Satellite Screenshot → Aerial Photo",
      cat: "image",
      type: "drive",
      summary: "지도 앱 위성 화면 캡처를 길·건물 배치는 그대로 두고 글씨·아이콘을 지운 고해상도 드론 항공사진으로 바꾼다.",
      when: "대지 분석·발표 자료에 깨끗한 항공사진이 필요할 때. 지도 캡처의 흐린 화질과 라벨이 거슬릴 때.",
      prompt: `Transform this Google Maps satellite screenshot into a photorealistic, high-resolution aerial photograph of the exact same location.

Preserve the layout precisely: every road, building footprint, rooftop shape, waterway, park, path, sports field and tree must stay in its original position, size and orientation. Do not add or remove buildings or change the urban structure.

Remove all map interface elements completely: text labels, street names, place pins, icons, logos, buttons, compass, zoom controls and watermarks. Fill those areas naturally with what would realistically be underneath (rooftops, asphalt, grass, water, trees).

Enhance realism and detail: sharp rooftop textures (tiles, gravel, solar panels), clear road markings, parked and moving cars, crosswalks, realistic trees with natural volume, green lawns with subtle variation, water with natural reflections and ripples.

Lighting: natural daylight with one consistent sun direction and matching realistic shadows, true-to-life colors, balanced contrast, no oversaturation.

Style: professional aerial drone photography, ultra-detailed, 8K, crisp focus, no blur, no distortion, no stitching or AI artifacts.`,
      tip: "방법: 지도 앱에서 위성 보기 캡처 → 이미지 올리고 프롬프트 붙여넣기. 원본은 ChatGPT·Gemini 등 어느 도구든 된다고 한다. 다른 지도 앱 캡처면 첫 줄의 이름만 바꾼다. 결과는 '그럴듯한' 사진이지 실제 촬영이 아니므로 측량·법적 자료로 쓰지 않는다.",
      tags: ["이미지", "건축", "항공사진", "지도", "대지 분석"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261028_223920_Instagram.jpg", url: "https://drive.google.com/file/d/1lhZtcw0uXBTOtJsqxEbLzZMjnDq5-XjU/view" }],
      drive: { fileId: "1lhZtcw0uXBTOtJsqxEbLzZMjnDq5-XjU", title: "Screenshot_20261028_223920_Instagram.jpg", modifiedTime: "2026-12-03T06:31:34.177Z" },
    },
    {
      id: "drive-penthouse-interior",
      title: "고급 주거 실내 화보 사진",
      en: "Luxury Interior Editorial Photo",
      cat: "image",
      type: "drive",
      summary: "공간·재료·창밖 풍경만 바꿔 쓰는 고급 주거 실내 사진 틀. 24mm 눈높이 대칭 구도의 건축 화보 느낌.",
      when: "인테리어 무드보드, 분양·리모델링 홍보 이미지, 재료 조합을 빠르게 볼 때.",
      prompt: `Ultra-realistic interior photograph of a {{공간_예_penthouse_living_room}} in a contemporary luxury home. {{재료와_가구}}. {{창밖_예_Floor-to-ceiling_windows_overlooking_a_city_skyline_at_midday}}. Warm, layered lighting. Eye-level camera, 24mm lens, symmetrical composition. Editorial architectural photography, natural materials.`,
      tip: "짧지만 '공간 → 재료 3가지 → 창 → 빛 → 카메라 → 사진 장르' 순서가 잘 잡혀 있어 다른 공간에도 쓰기 좋다. 재료는 '트래버틴 벽, 밝은 석재 바닥, 곡선 부클레 소파'처럼 이름으로 적는다.",
      tags: ["이미지", "인테리어", "건축 사진", "화보"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261101_100936_Instagram.jpg", url: "https://drive.google.com/file/d/1ZR5Ix0oY6GUxrtNxLKIxPul0dwXv2I_L/view" }],
      drive: { fileId: "1ZR5Ix0oY6GUxrtNxLKIxPul0dwXv2I_L", title: "Screenshot_20261101_100936_Instagram.jpg", modifiedTime: "2026-12-03T06:31:33.077Z" },
    },
    {
      id: "drive-render-genuine-camera",
      title: "상황별 카메라로 '진짜 사진' 만들기",
      en: "Genuine Camera Photo Presets",
      cat: "image",
      type: "drive",
      summary: "건축 렌더·사진의 구도와 재료는 그대로 두고, 상황(좁은 실내·물가·비·재질·눈)에 맞는 카메라로 찍은 진짜 사진처럼 바꾼다.",
      when: "렌더가 CG처럼 보일 때, 장면에 맞는 사진 표현(수직 보정, 장노출 반사, 젖은 노면, 눈)을 넣고 싶을 때.",
      prompt: `Change the style of the image, make it look like a genuine {{카메라}} photograph, {{렌즈와_설정}}. Preserve the exact composition, subject, geometry and all original building materials. {{사진_표현}} No CGI, HDR, oversharpening, {{피할_것_예_fisheye_distortion,_blown_windows_or_artificial_glow}}.`,
      tip: "같은 게시자의 두 시리즈를 한 틀로 합쳤다. 기본값은 좁은 실내용(Canon EOS R6 II + 15mm). 다른 프리셋:\n· 물가 반사: Nikon Z8, 24-70mm f/2.8 lens, 6-stop ND filter, 20-second long exposure on a tripod — 비단 같은 수면과 거울 반사, 건물은 선명하게 정지\n· 비 오는 거리: OM System OM-1 Mark II, 12-40mm f/2.8 lens, shot during light steady rain — 젖은 노면 반사, 어둡게 젖은 외벽, 공기 중 가는 빗줄기\n· 재질 디테일: Sony A7R V, 61MP, 35mm f/8 lens — 콘크리트·목재·금속·유리의 미세한 질감, 인위적 샤프닝 없이\n· 눈 내린 아침: Pentax K-1 II full-frame, 24-70mm f/2.8 lens, shot after fresh snowfall on a clear, cold morning — 얇게 쌓인 눈, 옅은 푸른 그림자, 눈은 회색·파랑 없이 흰색\n다른 시리즈의 카메라: GFX100S(도시), Linhof Technika 4×5 + Tri-X(흑백), Hasselblad X2D(풍경), Sony A7S III(야경), Leica SL2(실내). 끝의 'No CGI, HDR, oversharpening'은 모든 버전 공통이다. 비슷한 카드: '렌더 이미지에 실제 카메라 느낌 입히기'(필름·분위기 위주).",
      tags: ["이미지", "건축", "렌더", "카메라 룩", "실사 변환"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261103_053037_Instagram.jpg 외", url: "https://drive.google.com/file/d/16wZCrlbmjEmQoCU6Z-e858cQqTJ4kFwz/view" }],
      drive: { fileId: "16wZCrlbmjEmQoCU6Z-e858cQqTJ4kFwz", title: "Screenshot_20261103_053037_Instagram.jpg", modifiedTime: "2026-12-03T06:31:32.961Z" },
    },

    /* ── 14차 (2026-12-09, Prompt-lib 인스타 캡처 6장: 빠르게 배우기 시리즈) ── */
    {
      id: "drive-learn-20-hours",
      title: "20시간 집중 학습 계획",
      en: "Learn Anything in 20 Hours",
      cat: "learning",
      type: "drive",
      summary: "새 주제를 결과의 80%를 내는 핵심 20% 개념에 집중해 2시간 × 10세션 계획으로 짜고, 세션마다 15분 복습을 넣는다.",
      when: "새 도구·기술을 짧은 기간에 '쓸 만한 수준'까지 익혀야 할 때.",
      prompt: `{{주제_예_엑셀_피벗_테이블과_차트}}를 빠르게 배워야 해. 결과의 80%를 만들어 내는 20%의 핵심 개념에 집중한 20시간짜리 계획을 만들어 줘. 2시간짜리 세션 10개로 나누고, 최고의 학습 자료와 각 세션이 끝날 때 하는 15분 복습을 포함해 줘.`,
      tip: "원본은 '20시간이면 충분하다는 것이 연구로 확인됐다'고 하지만, 20시간은 조시 카우프먼의 책 『처음 20시간』의 주장이다. 전문가 수준이 아니라 '기본을 할 줄 아는 수준'이 목표라고 생각하면 맞다. AI가 추천하는 자료는 실제로 있는지 꼭 확인한다. 복습은 다시 읽기보다 '퀴즈로 복습하기' 카드처럼 떠올려 보는 방식이 효과가 크다.",
      tags: ["학습", "공부 계획", "80/20", "빠르게 배우기"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261208_221735_Instagram.jpg", url: "https://drive.google.com/file/d/1vjddPm8OzImYpvrniblfSuNBliFQmszC/view" }],
      drive: { fileId: "1vjddPm8OzImYpvrniblfSuNBliFQmszC", title: "Screenshot_20261208_221735_Instagram.jpg", modifiedTime: "2026-12-09T00:49:22.804Z" },
    },
    {
      id: "drive-one-page-summary",
      title: "5분 복습용 한 장 요약 노트",
      en: "One-Page Cheat Sheet",
      cat: "learning",
      type: "drive",
      summary: "주제의 핵심 개념을 글머리 기호·도식·예시로 한 페이지에 담아, 회의나 시험 직전 5분 안에 훑어볼 수 있게 만든다.",
      when: "시험·발표·회의 직전에 빠르게 다시 볼 자료가 필요할 때.",
      prompt: `{{주제_예_건축기사_건축설비_급수·배수}}의 핵심 개념을 한 페이지로 요약해 줘. 5분 안에 복습할 수 있도록 글머리 기호, 도식, 예시를 사용해 줘.`,
      tip: "요약본은 '보는 자료'라서 기억에 남기는 효과는 약하다. 먼저 백지에 내가 아는 것을 써 본 뒤 이 요약본과 비교하면 빠진 곳이 바로 보인다. 숫자·공식이 들어가면 교재와 한 번 대조한다.",
      tags: ["학습", "요약", "복습", "시험"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261208_221740_Instagram.jpg", url: "https://drive.google.com/file/d/1I-9kJAIcTirPOstTaiAbSwIPG4f229R4/view" }],
      drive: { fileId: "1I-9kJAIcTirPOstTaiAbSwIPG4f229R4", title: "Screenshot_20261208_221740_Instagram.jpg", modifiedTime: "2026-12-09T00:49:22.922Z" },
    },
    {
      id: "drive-learning-ladder",
      title: "학습 사다리: 난이도 5단계 로드맵",
      en: "5-Level Learning Ladder",
      cat: "learning",
      type: "drive",
      summary: "주제를 초급부터 고급까지 5단계로 나누고, 단계마다 분명한 목표와 다음 단계로 올라가는 방법을 보여 준다.",
      when: "지금 내 수준이 어디쯤인지, 다음에 무엇을 해야 할지 모를 때.",
      prompt: `{{주제_예_파이썬_데이터_분석}}를 난이도 5단계로 나눠 줘. 1단계(초급)에서 5단계(고급)까지 어떻게 올라가야 하는지, 각 단계마다 분명한 목표와 함께 보여 줘.`,
      tip: "끝에 '각 단계를 통과했는지 확인할 수 있는 과제 하나씩도 붙여 줘'를 덧붙이면 내 위치를 직접 확인할 수 있다. 결과를 받은 뒤 '나는 몇 단계일 것 같은지 질문 3개로 진단해 줘'로 이어 가도 좋다.",
      tags: ["학습", "로드맵", "수준 진단", "목표"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261208_221751_Instagram.jpg", url: "https://drive.google.com/file/d/101TUHoUFoFEThP8cweEhR1cgmfGfiN5-/view" }],
      drive: { fileId: "101TUHoUFoFEThP8cweEhR1cgmfGfiN5-", title: "Screenshot_20261208_221751_Instagram.jpg", modifiedTime: "2026-12-09T00:49:23.114Z" },
    },
    {
      id: "drive-best-learning-resources",
      title: "꼭 볼 학습 자료 5가지 고르기",
      en: "Top 5 Learning Resources",
      cat: "learning",
      type: "drive",
      summary: "주제를 빠르게 배우기 위한 책·영상·강의·전문가 5가지를 고르고, 각각 왜 시간을 들일 가치가 있는지 설명하게 한다.",
      when: "자료가 너무 많아 무엇부터 봐야 할지 모를 때.",
      prompt: `{{주제_예_UX_리서치_기초}}를 빠르게 배우기 위한 최고의 자료(책, 영상, 강의 또는 전문가) 5가지를 목록으로 만들고, 각각이 왜 내 시간을 들일 가치가 있는지 설명해 줘.`,
      tip: "AI는 그럴듯한 책 제목이나 강의를 지어낼 수 있다. 웹 검색이 되는 AI에서 쓰거나, 끝에 '실제로 있는지 확신할 수 없는 자료는 표시해 줘'를 덧붙이고 받은 목록은 직접 검색해 확인한다.",
      tags: ["학습", "자료 추천", "책", "강의"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261208_221755_Instagram.jpg", url: "https://drive.google.com/file/d/1TEKiv_sCHfaI9W9hnmdb5vKf-rrQG01G/view" }],
      drive: { fileId: "1TEKiv_sCHfaI9W9hnmdb5vKf-rrQG01G", title: "Screenshot_20261208_221755_Instagram.jpg", modifiedTime: "2026-12-09T00:49:23.002Z" },
    },
    {
      id: "drive-feynman-teach-back",
      title: "내 말로 다시 설명하기 (파인만 되묻기)",
      en: "Feynman Teach-Back Loop",
      cat: "learning",
      type: "drive",
      summary: "AI가 쉽게 설명한 뒤 내가 내 말로 다시 설명하게 하고, 틀린 곳을 짚어 다시 가르치기를 혼자 설명할 수 있을 때까지 반복한다.",
      when: "읽고 나면 아는 것 같은데 막상 설명하려면 막힐 때.",
      prompt: `{{주제_예_복리와_단리의_차이}}를 최대한 쉽게 설명해 줘. 그다음 내가 내 말로 다시 설명하게 해 줘. 내가 틀린 부분을 짚어 주고, 이해하지 못한 부분은 다시 가르쳐 주고, 내가 혼자서 설명할 수 있을 때까지 이 과정을 반복해 줘.`,
      tip: "기본 카드 '파인만식 쉬운 설명'은 AI가 설명하는 데서 끝나지만, 이 카드는 내가 다시 설명하는 단계까지 이어진다. 설명할 때 교재를 보지 않아야 효과가 있다.",
      tags: ["학습", "파인만", "설명", "자기 점검"],
      sources: [{ name: "내 드라이브 Prompt-lib: Screenshot_20261208_221759_Instagram.jpg", url: "https://drive.google.com/file/d/1LawmCkR0O7uc14cZAOfGd46njXhc7krb/view" }],
      drive: { fileId: "1LawmCkR0O7uc14cZAOfGd46njXhc7krb", title: "Screenshot_20261208_221759_Instagram.jpg", modifiedTime: "2026-12-09T00:49:23.245Z" },
    },
  ],
};
