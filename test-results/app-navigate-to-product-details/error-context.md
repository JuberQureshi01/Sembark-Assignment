# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.ts >> navigate to product details
- Location: e2e-tests\app.spec.ts:14:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('article').first().getByTestId('product-detail-link')
    - locator resolved to <a data-discover="true" href="/product/4/details" data-testid="product-detail-link" class="rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-slate-900 backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg md:px-5 md:py-2.5 md:text-sm">Quick View</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">…</div> from <footer class="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/90 backdrop-blur-xl">…</footer> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "ShopSphere Modern Commerce" [ref=e5] [cursor=pointer]:
        - /url: /
        - img [ref=e7]
        - generic [ref=e11]:
          - heading "ShopSphere" [level=1] [ref=e12]
          - paragraph [ref=e13]: Modern Commerce
      - navigation [ref=e14]:
        - link "Home" [ref=e15] [cursor=pointer]:
          - /url: /
        - link [ref=e16] [cursor=pointer]:
          - /url: /cart
          - img [ref=e18]
  - main [ref=e21]:
    - generic [ref=e22]:
      - generic [ref=e26]:
        - generic [ref=e27]: Premium Collection
        - heading "Discover Products You'll Actually Love" [level=1] [ref=e28]:
          - text: Discover Products
          - generic [ref=e29]: You'll Actually Love
        - paragraph [ref=e30]: Explore trending products across multiple categories, carefully curated to deliver quality, style, and value.
        - generic [ref=e31]:
          - generic [ref=e32]:
            - heading "20+" [level=3] [ref=e33]
            - paragraph [ref=e34]: Products Available
          - generic [ref=e35]:
            - heading "5+" [level=3] [ref=e36]
            - paragraph [ref=e37]: Categories
          - generic [ref=e38]:
            - heading "100%" [level=3] [ref=e39]
            - paragraph [ref=e40]: Secure Shopping
      - generic [ref=e41]:
        - generic [ref=e43]:
          - heading "Browse Categories" [level=2] [ref=e44]
          - paragraph [ref=e45]: Select a category to discover products.
        - generic [ref=e46]:
          - generic [ref=e47]:
            - img [ref=e48]
            - heading "Filters" [level=2] [ref=e49]
          - generic [ref=e50]:
            - generic [ref=e51]:
              - img [ref=e52]
              - textbox "Search products..." [ref=e55]
            - spinbutton [ref=e56]
            - spinbutton [ref=e57]
            - combobox [ref=e58]:
              - option "Sort By" [selected]
              - 'option "Price: Low to High"'
              - 'option "Price: High to Low"'
          - button "Reset Filters" [ref=e60]:
            - img [ref=e61]
            - text: Reset Filters
        - generic [ref=e65]:
          - button "All" [ref=e66]:
            - generic [ref=e67]: All
          - button "Clothesr Clothesr" [ref=e68]:
            - img "Clothesr" [ref=e69]
            - generic [ref=e70]: Clothesr
          - button "Updated Category Name Updated Category Name" [ref=e71]:
            - img "Updated Category Name" [ref=e72]
            - generic [ref=e73]: Updated Category Name
          - button "Furniture Furniture" [ref=e74]:
            - img "Furniture" [ref=e75]
            - generic [ref=e76]: Furniture
          - button "Shoes Shoes" [ref=e77]:
            - img "Shoes" [ref=e78]
            - generic [ref=e79]: Shoes
          - button "Miscellaneous Miscellaneous" [ref=e80]:
            - img "Miscellaneous" [ref=e81]
            - generic [ref=e82]: Miscellaneous
          - button "Clothesr Clothesr" [ref=e83]:
            - img "Clothesr" [ref=e84]
            - generic [ref=e85]: Clothesr
          - button "Updated Category Name Updated Category Name" [ref=e86]:
            - img "Updated Category Name" [ref=e87]
            - generic [ref=e88]: Updated Category Name
          - button "Furniture Furniture" [ref=e89]:
            - img "Furniture" [ref=e90]
            - generic [ref=e91]: Furniture
          - button "Shoes Shoes" [ref=e92]:
            - img "Shoes" [ref=e93]
            - generic [ref=e94]: Shoes
          - button "Miscellaneous Miscellaneous" [ref=e95]:
            - img "Miscellaneous" [ref=e96]
            - generic [ref=e97]: Miscellaneous
      - generic [ref=e98]:
        - article [ref=e99]:
          - generic [ref=e100]:
            - img "Classic Grey Hooded Sweatshirt - 1" [ref=e102]
            - generic [ref=e104]: Clothesr
            - button [ref=e105]:
              - img [ref=e106]
            - generic [ref=e108]:
              - button [ref=e109]
              - button [ref=e110]
              - button [ref=e111]
            - generic [ref=e112]: 1/3
          - generic [ref=e113]:
            - generic [ref=e115]:
              - generic [ref=e116]:
                - img [ref=e117]
                - generic [ref=e119]: "4.5"
              - generic [ref=e120]: (100)
            - heading "Classic Grey Hooded Sweatshirt" [level=3] [ref=e121]
            - paragraph [ref=e122]: Elevate your casual wear with our Classic Grey Hooded Sweats...
            - generic [ref=e123]:
              - generic [ref=e124]:
                - paragraph [ref=e125]: Price
                - paragraph [ref=e127]: ₹70
              - button "Add" [ref=e128]:
                - img [ref=e129]
                - generic [ref=e133]: Add
        - article [ref=e134]:
          - generic [ref=e135]:
            - img "Classic Black Hooded Sweatshirt - 1" [ref=e137]
            - generic [ref=e139]: Clothesr
            - button [ref=e140]:
              - img [ref=e141]
            - generic [ref=e143]:
              - button [ref=e144]
              - button [ref=e145]
              - button [ref=e146]
            - generic [ref=e147]: 1/3
          - generic [ref=e148]:
            - generic [ref=e150]:
              - generic [ref=e151]:
                - img [ref=e152]
                - generic [ref=e154]: "4.5"
              - generic [ref=e155]: (100)
            - heading "Classic Black Hooded Sweatshirt" [level=3] [ref=e156]
            - paragraph [ref=e157]: Elevate your casual wardrobe with our Classic Black Hooded S...
            - generic [ref=e158]:
              - generic [ref=e159]:
                - paragraph [ref=e160]: Price
                - paragraph [ref=e162]: ₹79
              - button "Add" [ref=e163]:
                - img [ref=e164]
                - generic [ref=e168]: Add
        - article [ref=e169]:
          - generic [ref=e170]:
            - img "Classic Comfort Fit Joggers - 1" [ref=e172]
            - generic [ref=e174]: Clothesr
            - button [ref=e175]:
              - img [ref=e176]
            - generic [ref=e178]:
              - button [ref=e179]
              - button [ref=e180]
              - button [ref=e181]
            - generic [ref=e182]: 1/3
          - generic [ref=e183]:
            - generic [ref=e185]:
              - generic [ref=e186]:
                - img [ref=e187]
                - generic [ref=e189]: "4.5"
              - generic [ref=e190]: (100)
            - heading "Classic Comfort Fit Joggers" [level=3] [ref=e191]
            - paragraph [ref=e192]: Discover the perfect blend of style and comfort with our Cla...
            - generic [ref=e193]:
              - generic [ref=e194]:
                - paragraph [ref=e195]: Price
                - paragraph [ref=e197]: ₹25
              - button "Add" [ref=e198]:
                - img [ref=e199]
                - generic [ref=e203]: Add
        - article [ref=e204]:
          - generic [ref=e205]:
            - img "Classic Comfort Drawstring Joggers - 1" [ref=e207]
            - generic [ref=e209]: Clothesr
            - button [ref=e210]:
              - img [ref=e211]
            - generic [ref=e213]:
              - button [ref=e214]
              - button [ref=e215]
            - generic [ref=e216]: 1/2
          - generic [ref=e217]:
            - generic [ref=e219]:
              - generic [ref=e220]:
                - img [ref=e221]
                - generic [ref=e223]: "4.5"
              - generic [ref=e224]: (100)
            - heading "Classic Comfort Drawstring Joggers" [level=3] [ref=e225]
            - paragraph [ref=e226]: Experience the perfect blend of comfort and style with our C...
            - generic [ref=e227]:
              - generic [ref=e228]:
                - paragraph [ref=e229]: Price
                - paragraph [ref=e231]: ₹79
              - button "Add" [ref=e232]:
                - img [ref=e233]
                - generic [ref=e237]: Add
        - article [ref=e238]:
          - generic [ref=e239]:
            - img "Classic Red Jogger Sweatpants - 1" [ref=e241]
            - generic [ref=e243]: Clothesr
            - button [ref=e244]:
              - img [ref=e245]
            - generic [ref=e247]:
              - button [ref=e248]
              - button [ref=e249]
              - button [ref=e250]
            - generic [ref=e251]: 1/3
          - generic [ref=e252]:
            - generic [ref=e254]:
              - generic [ref=e255]:
                - img [ref=e256]
                - generic [ref=e258]: "4.5"
              - generic [ref=e259]: (100)
            - heading "Classic Red Jogger Sweatpants" [level=3] [ref=e260]
            - paragraph [ref=e261]: Experience ultimate comfort with our red jogger sweatpants, ...
            - generic [ref=e262]:
              - generic [ref=e263]:
                - paragraph [ref=e264]: Price
                - paragraph [ref=e266]: ₹98
              - button "Add" [ref=e267]:
                - img [ref=e268]
                - generic [ref=e272]: Add
        - article [ref=e273]:
          - generic [ref=e274]:
            - img "Classic Navy Blue Baseball Cap - 1" [ref=e276]
            - generic [ref=e278]: Clothesr
            - button [ref=e279]:
              - img [ref=e280]
            - generic [ref=e282]:
              - button [ref=e283]
              - button [ref=e284]
              - button [ref=e285]
            - generic [ref=e286]: 1/3
          - generic [ref=e287]:
            - generic [ref=e289]:
              - generic [ref=e290]:
                - img [ref=e291]
                - generic [ref=e293]: "4.5"
              - generic [ref=e294]: (100)
            - heading "Classic Navy Blue Baseball Cap" [level=3] [ref=e295]
            - paragraph [ref=e296]: Step out in style with this sleek navy blue baseball cap. Cr...
            - generic [ref=e297]:
              - generic [ref=e298]:
                - paragraph [ref=e299]: Price
                - paragraph [ref=e301]: ₹61
              - button "Add" [ref=e302]:
                - img [ref=e303]
                - generic [ref=e307]: Add
        - article [ref=e308]:
          - generic [ref=e309]:
            - img "Classic Red Baseball Cap - 1" [ref=e311]
            - generic [ref=e313]: Clothesr
            - button [ref=e314]:
              - img [ref=e315]
            - generic [ref=e317]:
              - button [ref=e318]
              - button [ref=e319]
              - button [ref=e320]
            - generic [ref=e321]: 1/3
          - generic [ref=e322]:
            - generic [ref=e324]:
              - generic [ref=e325]:
                - img [ref=e326]
                - generic [ref=e328]: "4.5"
              - generic [ref=e329]: (100)
            - heading "Classic Red Baseball Cap" [level=3] [ref=e330]
            - paragraph [ref=e331]: Elevate your casual wardrobe with this timeless red baseball...
            - generic [ref=e332]:
              - generic [ref=e333]:
                - paragraph [ref=e334]: Price
                - paragraph [ref=e336]: ₹35
              - button "Add" [ref=e337]:
                - img [ref=e338]
                - generic [ref=e342]: Add
        - article [ref=e343]:
          - generic [ref=e344]:
            - img "Classic Black Baseball Cap - 1" [ref=e346]
            - generic [ref=e348]: Clothesr
            - button [ref=e349]:
              - img [ref=e350]
            - generic [ref=e352]:
              - button [ref=e353]
              - button [ref=e354]
              - button [ref=e355]
            - generic [ref=e356]: 1/3
          - generic [ref=e357]:
            - generic [ref=e359]:
              - generic [ref=e360]:
                - img [ref=e361]
                - generic [ref=e363]: "4.5"
              - generic [ref=e364]: (100)
            - heading "Classic Black Baseball Cap" [level=3] [ref=e365]
            - paragraph [ref=e366]: Elevate your casual wear with this timeless black baseball c...
            - generic [ref=e367]:
              - generic [ref=e368]:
                - paragraph [ref=e369]: Price
                - paragraph [ref=e371]: ₹58
              - button "Add" [ref=e372]:
                - img [ref=e373]
                - generic [ref=e377]: Add
        - article [ref=e378]:
          - generic [ref=e379]:
            - img "Classic High-Waisted Athletic Shorts - 1" [ref=e381]
            - generic [ref=e383]: Clothesr
            - button [ref=e384]:
              - img [ref=e385]
            - generic [ref=e387]:
              - button [ref=e388]
              - button [ref=e389]
              - button [ref=e390]
            - generic [ref=e391]: 1/3
          - generic [ref=e392]:
            - generic [ref=e394]:
              - generic [ref=e395]:
                - img [ref=e396]
                - generic [ref=e398]: "4.5"
              - generic [ref=e399]: (100)
            - heading "Classic High-Waisted Athletic Shorts" [level=3] [ref=e400]
            - paragraph [ref=e401]: Stay comfortable and stylish with our Classic High-Waisted A...
            - generic [ref=e402]:
              - generic [ref=e403]:
                - paragraph [ref=e404]: Price
                - paragraph [ref=e406]: ₹43
              - button "Add" [ref=e407]:
                - img [ref=e408]
                - generic [ref=e412]: Add
        - article [ref=e413]:
          - generic [ref=e414]:
            - img "Classic White Crew Neck T-Shirt - 1" [ref=e416]
            - generic [ref=e418]: Clothesr
            - button [ref=e419]:
              - img [ref=e420]
            - generic [ref=e422]:
              - button [ref=e423]
              - button [ref=e424]
              - button [ref=e425]
            - generic [ref=e426]: 1/3
          - generic [ref=e427]:
            - generic [ref=e429]:
              - generic [ref=e430]:
                - img [ref=e431]
                - generic [ref=e433]: "4.5"
              - generic [ref=e434]: (100)
            - heading "Classic White Crew Neck T-Shirt" [level=3] [ref=e435]
            - paragraph [ref=e436]: Elevate your basics with this versatile white crew neck tee....
            - generic [ref=e437]:
              - generic [ref=e438]:
                - paragraph [ref=e439]: Price
                - paragraph [ref=e441]: ₹39
              - button "Add" [ref=e442]:
                - img [ref=e443]
                - generic [ref=e447]: Add
        - article [ref=e448]:
          - generic [ref=e449]:
            - img "Classic White Tee - Timeless Style and Comfort - 1" [ref=e451]
            - generic [ref=e453]: Clothesr
            - button [ref=e454]:
              - img [ref=e455]
            - generic [ref=e457]:
              - button [ref=e458]
              - button [ref=e459]
              - button [ref=e460]
            - generic [ref=e461]: 1/3
          - generic [ref=e462]:
            - generic [ref=e464]:
              - generic [ref=e465]:
                - img [ref=e466]
                - generic [ref=e468]: "4.5"
              - generic [ref=e469]: (100)
            - heading "Classic White Tee - Timeless Style and Comfort" [level=3] [ref=e470]
            - paragraph [ref=e471]: Elevate your everyday wardrobe with our Classic White Tee. C...
            - generic [ref=e472]:
              - generic [ref=e473]:
                - paragraph [ref=e474]: Price
                - paragraph [ref=e476]: ₹73
              - button "Add" [ref=e477]:
                - img [ref=e478]
                - generic [ref=e482]: Add
        - article [ref=e483]:
          - generic [ref=e484]:
            - img "Classic Black T-Shirt - 1" [ref=e486]
            - generic [ref=e488]: Clothesr
            - button [ref=e489]:
              - img [ref=e490]
            - generic [ref=e492]:
              - button [ref=e493]
              - button [ref=e494]
              - button [ref=e495]
            - generic [ref=e496]: 1/3
          - generic [ref=e497]:
            - generic [ref=e499]:
              - generic [ref=e500]:
                - img [ref=e501]
                - generic [ref=e503]: "4.5"
              - generic [ref=e504]: (100)
            - heading "Classic Black T-Shirt" [level=3] [ref=e505]
            - paragraph [ref=e506]: Elevate your everyday style with our Classic Black T-Shirt. ...
            - generic [ref=e507]:
              - generic [ref=e508]:
                - paragraph [ref=e509]: Price
                - paragraph [ref=e511]: ₹35
              - button "Add" [ref=e512]:
                - img [ref=e513]
                - generic [ref=e517]: Add
        - article [ref=e518]:
          - generic [ref=e519]:
            - img "Sleek White & Orange Wireless Gaming Controller - 1" [ref=e521]
            - generic [ref=e523]: Updated Category Name
            - button [ref=e524]:
              - img [ref=e525]
            - generic [ref=e527]:
              - button [ref=e528]
              - button [ref=e529]
              - button [ref=e530]
            - generic [ref=e531]: 1/3
          - generic [ref=e532]:
            - generic [ref=e534]:
              - generic [ref=e535]:
                - img [ref=e536]
                - generic [ref=e538]: "4.5"
              - generic [ref=e539]: (100)
            - heading "Sleek White & Orange Wireless Gaming Controller" [level=3] [ref=e540]
            - paragraph [ref=e541]: Elevate your gaming experience with this state-of-the-art wi...
            - generic [ref=e542]:
              - generic [ref=e543]:
                - paragraph [ref=e544]: Price
                - paragraph [ref=e546]: ₹69
              - button "Add" [ref=e547]:
                - img [ref=e548]
                - generic [ref=e552]: Add
        - article [ref=e553]:
          - generic [ref=e554]:
            - img "Sleek Wireless Headphone & Inked Earbud Set - 1" [ref=e556]
            - generic [ref=e558]: Updated Category Name
            - button [ref=e559]:
              - img [ref=e560]
            - generic [ref=e562]:
              - button [ref=e563]
              - button [ref=e564]
              - button [ref=e565]
            - generic [ref=e566]: 1/3
          - generic [ref=e567]:
            - generic [ref=e569]:
              - generic [ref=e570]:
                - img [ref=e571]
                - generic [ref=e573]: "4.5"
              - generic [ref=e574]: (100)
            - heading "Sleek Wireless Headphone & Inked Earbud Set" [level=3] [ref=e575]
            - paragraph [ref=e576]: Experience the fusion of style and sound with this sophistic...
            - generic [ref=e577]:
              - generic [ref=e578]:
                - paragraph [ref=e579]: Price
                - paragraph [ref=e581]: ₹44
              - button "Add" [ref=e582]:
                - img [ref=e583]
                - generic [ref=e587]: Add
        - article [ref=e588]:
          - generic [ref=e589]:
            - img "Sleek Comfort-Fit Over-Ear Headphones - 1" [ref=e591]
            - generic [ref=e593]: Updated Category Name
            - button [ref=e594]:
              - img [ref=e595]
            - generic [ref=e597]:
              - button [ref=e598]
              - button [ref=e599]
              - button [ref=e600]
            - generic [ref=e601]: 1/3
          - generic [ref=e602]:
            - generic [ref=e604]:
              - generic [ref=e605]:
                - img [ref=e606]
                - generic [ref=e608]: "4.5"
              - generic [ref=e609]: (100)
            - heading "Sleek Comfort-Fit Over-Ear Headphones" [level=3] [ref=e610]
            - paragraph [ref=e611]: Experience superior sound quality with our Sleek Comfort-Fit...
            - generic [ref=e612]:
              - generic [ref=e613]:
                - paragraph [ref=e614]: Price
                - paragraph [ref=e616]: ₹28
              - button "Add" [ref=e617]:
                - img [ref=e618]
                - generic [ref=e622]: Add
        - article [ref=e623]:
          - generic [ref=e624]:
            - img "Efficient 2-Slice Toaster - 1" [ref=e626]
            - generic [ref=e628]: Updated Category Name
            - button [ref=e629]:
              - img [ref=e630]
            - generic [ref=e632]:
              - button [ref=e633]
              - button [ref=e634]
              - button [ref=e635]
            - generic [ref=e636]: 1/3
          - generic [ref=e637]:
            - generic [ref=e639]:
              - generic [ref=e640]:
                - img [ref=e641]
                - generic [ref=e643]: "4.5"
              - generic [ref=e644]: (100)
            - heading "Efficient 2-Slice Toaster" [level=3] [ref=e645]
            - paragraph [ref=e646]: Enhance your morning routine with our sleek 2-slice toaster,...
            - generic [ref=e647]:
              - generic [ref=e648]:
                - paragraph [ref=e649]: Price
                - paragraph [ref=e651]: ₹48
              - button "Add" [ref=e652]:
                - img [ref=e653]
                - generic [ref=e657]: Add
        - article [ref=e658]:
          - generic [ref=e659]:
            - img "Sleek Modern Laptop with Ambient Lighting - 1" [ref=e661]
            - generic [ref=e663]: Updated Category Name
            - button [ref=e664]:
              - img [ref=e665]
            - generic [ref=e667]:
              - button [ref=e668]
              - button [ref=e669]
              - button [ref=e670]
            - generic [ref=e671]: 1/3
          - generic [ref=e672]:
            - generic [ref=e674]:
              - generic [ref=e675]:
                - img [ref=e676]
                - generic [ref=e678]: "4.5"
              - generic [ref=e679]: (100)
            - heading "Sleek Modern Laptop with Ambient Lighting" [level=3] [ref=e680]
            - paragraph [ref=e681]: Experience next-level computing with our ultra-slim laptop, ...
            - generic [ref=e682]:
              - generic [ref=e683]:
                - paragraph [ref=e684]: Price
                - paragraph [ref=e686]: ₹43
              - button "Add" [ref=e687]:
                - img [ref=e688]
                - generic [ref=e692]: Add
        - article [ref=e693]:
          - generic [ref=e694]:
            - img "Sleek Modern Laptop for Professionals - 1" [ref=e696]
            - generic [ref=e698]: Updated Category Name
            - button [ref=e699]:
              - img [ref=e700]
            - generic [ref=e702]:
              - button [ref=e703]
              - button [ref=e704]
              - button [ref=e705]
            - generic [ref=e706]: 1/3
          - generic [ref=e707]:
            - generic [ref=e709]:
              - generic [ref=e710]:
                - img [ref=e711]
                - generic [ref=e713]: "4.5"
              - generic [ref=e714]: (100)
            - heading "Sleek Modern Laptop for Professionals" [level=3] [ref=e715]
            - paragraph [ref=e716]: Experience cutting-edge technology and elegant design with o...
            - generic [ref=e717]:
              - generic [ref=e718]:
                - paragraph [ref=e719]: Price
                - paragraph [ref=e721]: ₹97
              - button "Add" [ref=e722]:
                - img [ref=e723]
                - generic [ref=e727]: Add
        - article [ref=e728]:
          - generic [ref=e729]:
            - img "Stylish Red & Silver Over-Ear Headphones - 1" [ref=e731]
            - generic [ref=e733]: Updated Category Name
            - button [ref=e734]:
              - img [ref=e735]
            - generic [ref=e737]:
              - button [ref=e738]
              - button [ref=e739]
              - button [ref=e740]
            - generic [ref=e741]: 1/3
          - generic [ref=e742]:
            - generic [ref=e744]:
              - generic [ref=e745]:
                - img [ref=e746]
                - generic [ref=e748]: "4.5"
              - generic [ref=e749]: (100)
            - heading "Stylish Red & Silver Over-Ear Headphones" [level=3] [ref=e750]
            - paragraph [ref=e751]: Immerse yourself in superior sound quality with these sleek ...
            - generic [ref=e752]:
              - generic [ref=e753]:
                - paragraph [ref=e754]: Price
                - paragraph [ref=e756]: ₹39
              - button "Add" [ref=e757]:
                - img [ref=e758]
                - generic [ref=e762]: Add
        - article [ref=e763]:
          - generic [ref=e764]:
            - img "Sleek Mirror Finish Phone Case - 1" [ref=e766]
            - generic [ref=e768]: Updated Category Name
            - button [ref=e769]:
              - img [ref=e770]
            - generic [ref=e772]:
              - button [ref=e773]
              - button [ref=e774]
              - button [ref=e775]
            - generic [ref=e776]: 1/3
          - generic [ref=e777]:
            - generic [ref=e779]:
              - generic [ref=e780]:
                - img [ref=e781]
                - generic [ref=e783]: "4.5"
              - generic [ref=e784]: (100)
            - heading "Sleek Mirror Finish Phone Case" [level=3] [ref=e785]
            - paragraph [ref=e786]: Enhance your smartphone's look with this ultra-sleek mirror ...
            - generic [ref=e787]:
              - generic [ref=e788]:
                - paragraph [ref=e789]: Price
                - paragraph [ref=e791]: ₹27
              - button "Add" [ref=e792]:
                - img [ref=e793]
                - generic [ref=e797]: Add
  - contentinfo [ref=e798]:
    - generic [ref=e799]:
      - generic [ref=e800]:
        - img [ref=e802]
        - generic [ref=e806]:
          - paragraph [ref=e807]: Total Items
          - paragraph [ref=e808]: "0"
      - generic [ref=e809]:
        - generic [ref=e810]:
          - paragraph [ref=e811]: Cart Value
          - paragraph [ref=e812]: ₹0.00
        - img [ref=e814]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("home page loads", async ({ page }) => {
  4  |   await page.goto("/");
  5  |   await expect(page.getByText("Premium Collection")).toBeVisible();
  6  | });
  7  | 
  8  | test("products render", async ({ page }) => {
  9  |   await page.goto("/");
  10 |   // Wait for the API to fetch products and render the first article
  11 |   await expect(page.locator("article").first()).toBeVisible();
  12 | });
  13 | 
  14 | test("navigate to product details", async ({ page }) => {
  15 |   await page.goto("/");
  16 | 
  17 |   // 1. Wait for the API to load products
  18 |   const firstProduct = page.locator("article").first();
  19 |   await expect(firstProduct).toBeVisible();
  20 | 
  21 |   // 2. Hover over the product to trigger Framer Motion's 'Quick View' button
  22 |   await firstProduct.hover();
  23 | 
  24 |   // 3. Select the 'Quick View' link using the test-id you smartly added!
  25 |   const quickViewLink = firstProduct.getByTestId("product-detail-link");
  26 | 
  27 |   // 4. CRITICAL: Wait for Framer Motion animation to finish fading in
  28 |   await expect(quickViewLink).toBeVisible();
  29 | 
  30 |   // 5. Click the link
> 31 |   await quickViewLink.click();
     |                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  32 | 
  33 |   // 6. Verify successful navigation by checking for elements on the Details page
  34 |   await expect(page.getByText("Back to Products")).toBeVisible();
  35 |   await expect(page.getByRole("button", { name: /add to cart/i })).toBeVisible();
  36 | });
  37 | 
  38 | test("add product to cart", async ({ page }) => {
  39 |   await page.goto("/");
  40 | 
  41 |   // 1. Navigate to Details Page (Using the same robust method as above)
  42 |   const firstProduct = page.locator("article").first();
  43 |   await expect(firstProduct).toBeVisible();
  44 |   
  45 |   await firstProduct.hover();
  46 |   const quickViewLink = firstProduct.getByTestId("product-detail-link");
  47 |   await expect(quickViewLink).toBeVisible();
  48 |   await quickViewLink.click();
  49 | 
  50 |   // 2. Wait for the Details page to load
  51 |   const addToCartBtn = page.getByRole("button", { name: /add to cart/i });
  52 |   await expect(addToCartBtn).toBeVisible();
  53 | 
  54 |   // 3. Click Add to Cart
  55 |   await addToCartBtn.click();
  56 | 
  57 |   // 4. Verify the state changed to "Added To Cart" (Based on your ProductInfo.tsx logic)
  58 |   await expect(page.getByText(/added to cart/i)).toBeVisible();
  59 | 
  60 |   // 5. Navigate to the Cart page
  61 |   await page.goto("/cart");
  62 | 
  63 |   // 6. Verify we are on the Cart page
  64 |   await expect(page.getByText(/cart summary/i)).toBeVisible();
  65 | });
```