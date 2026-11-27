document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "https://vectorsigma.org/briefer/api/v1";
    const CUSTOMER_NUMBER = "1";

    const productList = document.querySelector(".product-list");
    const searchInput = document.querySelector("#product-search");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const sortSelect = document.querySelector("#sort-products");
    const status = document.querySelector("#product-status");

    let products = [];
    let nextCursor = null;
    let activeFilter = "all";

    function createTextElement(tag, text, className = "") {
        const element = document.createElement(tag);
        element.textContent = text ?? "";

        if (className) {
            element.className = className;
        }

        return element;
    }

    function showMessage(message, retryFunction = null) {
        if (!status) return;

        status.replaceChildren();
        status.textContent = message;

        if (retryFunction) {
            const button = createTextElement("button", "Try again");
            button.type = "button";
            button.addEventListener("click", retryFunction);
            status.appendChild(button);
        }
    }

    function wait(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }

    async function fetchJSON(url) {
        const maximumAttempts = 3;

        for (let attempt = 1; attempt <= maximumAttempts; attempt++) {
            const response = await fetch(url);

            if (response.status === 429 && attempt < maximumAttempts) {
                const retryHeader = response.headers.get("Retry-After");
                let delaySeconds = Number(retryHeader);

                if (!retryHeader || !Number.isFinite(delaySeconds)) {
                    delaySeconds = 3;
                }

                delaySeconds = Math.max(0, delaySeconds);

                showMessage(
                    `The server is busy. Trying again in ${delaySeconds} seconds...`
                );

                await wait(delaySeconds * 1000);
                continue;
            }

            if (!response.ok) {
                const error = new Error(
                    `The server returned error ${response.status}.`
                );

                error.status = response.status;
                throw error;
            }

            return await response.json();
        }

        const error = new Error("The server is still busy. Please try again.");
        error.status = 429;
        throw error;
    }

    async function loadCustomerDetails() {
        let customerDetails = document.querySelector("#customer-details");

        if (!customerDetails) {
            customerDetails = document.createElement("section");
            customerDetails.id = "customer-details";

            const main = document.querySelector("main");

            if (main) {
                main.insertBefore(customerDetails, main.firstChild);
            }
        }

        customerDetails.setAttribute("aria-live", "polite");
        customerDetails.textContent = "Loading farm details...";

        try {
            const url =
                `${API_URL}/customer?customer=${CUSTOMER_NUMBER}&lang=fi`;

            const customer = await fetchJSON(url);

            customerDetails.replaceChildren();

            customerDetails.appendChild(
                createTextElement("h2", customer.company || "Farm details")
            );

            if (customer.type) {
                customerDetails.appendChild(
                    createTextElement("p", `Type: ${customer.type}`)
                );
            }

            if (customer.contact) {
                customerDetails.appendChild(
                    createTextElement("p", `Contact: ${customer.contact}`)
                );
            }

            if (customer.address) {
                customerDetails.appendChild(
                    createTextElement("p", `Address: ${customer.address}`)
                );
            }

            if (customer.town) {
                customerDetails.appendChild(
                    createTextElement("p", `Town: ${customer.town}`)
                );
            }

            function addHours(title, hours) {
                if (!Array.isArray(hours) || hours.length === 0) return;

                customerDetails.appendChild(
                    createTextElement("h3", title)
                );

                hours.forEach(entry => {
                    if (!entry) return;

                    const days = entry.days || "";
                    const opening = entry.open || "";
                    const closing = entry.close || "";

                    customerDetails.appendChild(
                        createTextElement(
                            "p",
                            `${days}: ${opening}–${closing}`
                        )
                    );
                });
            }

            addHours("Opening hours", customer.hours);
            addHours("Summer opening hours", customer.summer_hours);

        } catch (error) {
            customerDetails.replaceChildren();

            customerDetails.appendChild(
                createTextElement(
                    "p",
                    "Farm details could not be loaded. Please try again."
                )
            );

            const button = createTextElement("button", "Try again");
            button.type = "button";
            button.addEventListener("click", loadCustomerDetails);

            customerDetails.appendChild(button);
        }
    }

    function getProductCategory(product) {
        const labels = Array.isArray(product.labels) ? product.labels : [];

        if (product.in_season === true) {
            return "fresh";
        }

        if (
            product.from_farm ||
            labels.includes("from our own farm")
        ) {
            return "farm";
        }

        if (product.stock_low === true) {
            return "offers";
        }

        return "all";
    }

    function createProductCard(product) {
        const article = document.createElement("article");
        article.className = "product-card";

        article.appendChild(
            createTextElement("h3", product.name || "Unnamed product")
        );

        if (product.image) {
            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name || "Product image";
            image.loading = "lazy";

            image.addEventListener("error", () => {
                image.remove();
            });

            article.appendChild(image);
        }

        if (product.category) {
            article.appendChild(
                createTextElement("p", `Category: ${product.category}`)
            );
        }

        if (
            product.price !== null &&
            product.price !== undefined &&
            Number.isFinite(Number(product.price))
        ) {
            const price = Number(product.price).toLocaleString("fi-FI", {
                style: "currency",
                currency: "EUR"
            });

            article.appendChild(
                createTextElement(
                    "p",
                    `${price}${product.unit ? ` / ${product.unit}` : ""}`
                )
            );
        } else {
            article.appendChild(
                createTextElement("p", "Ask at the counter")
            );
        }

        if (product.from_farm) {
            article.appendChild(
                createTextElement("p", `Farm: ${product.from_farm}`)
            );
        }

        if (product.in_season === true) {
            article.appendChild(
                createTextElement("p", "In season")
            );
        }

        if (product.stock_low === true) {
            article.appendChild(
                createTextElement("p", "Limited stock")
            );
        }

        if (Array.isArray(product.labels)) {
            product.labels.forEach(label => {
                if (label) {
                    article.appendChild(
                        createTextElement("p", label)
                    );
                }
            });
        }

        return article;
    }

    function updateProducts() {
        if (!productList) return;

        const searchText = searchInput
            ? searchInput.value.toLocaleLowerCase("fi").trim()
            : "";

        let visibleProducts = products.filter(product => {
            const category = getProductCategory(product);

            const matchesFilter =
                activeFilter === "all" || category === activeFilter;

            const labels = Array.isArray(product.labels)
                ? product.labels
                : [];

            const searchableText = [
                product.name,
                product.category,
                product.from_farm,
                ...labels
            ]
                .filter(value => value !== null && value !== undefined)
                .join(" ")
                .toLocaleLowerCase("fi");

            return matchesFilter && searchableText.includes(searchText);
        });

        if (sortSelect) {
            const sortValue = sortSelect.value;

            visibleProducts.sort((a, b) => {
                if (sortValue === "name-asc") {
                    return (a.name || "").localeCompare(b.name || "", "fi");
                }

                if (sortValue === "name-desc") {
                    return (b.name || "").localeCompare(a.name || "", "fi");
                }

                const priceA = Number(a.price);
                const priceB = Number(b.price);

                const validA =
                    a.price !== null &&
                    a.price !== undefined &&
                    Number.isFinite(priceA);

                const validB =
                    b.price !== null &&
                    b.price !== undefined &&
                    Number.isFinite(priceB);

                if (!validA && !validB) return 0;
                if (!validA) return 1;
                if (!validB) return -1;

                if (sortValue === "price-asc") {
                    return priceA - priceB;
                }

                if (sortValue === "price-desc") {
                    return priceB - priceA;
                }

                return 0;
            });
        }

        productList.replaceChildren();

        visibleProducts.forEach(product => {
            productList.appendChild(createProductCard(product));
        });

        if (products.length === 0) {
            showMessage("The menu is empty right now.");
        } else if (visibleProducts.length === 0) {
            showMessage(`No products match "${searchText}".`);
        } else {
            showMessage(
                `Showing ${visibleProducts.length} of ${products.length} products.`
            );
        }
    }

    function getItemsUrl(cursor = null) {
    const url = new URL(`${API_URL}/items`);
    url.searchParams.set("customer", CUSTOMER_NUMBER);

    if (cursor !== null && cursor !== undefined) {
        url.searchParams.set("cursor", cursor);
    }

    return url.toString();
}

    async function loadProducts(loadMore = false) {
        if (!productList || !status) return;

        if (!loadMore) {
            products = [];
            nextCursor = null;
            productList.replaceChildren();
        }

        productList.setAttribute("aria-busy", "true");
        showMessage("Loading products...");

        try {
            const url = getItemsUrl(loadMore ? nextCursor : null);
            const data = await fetchJSON(url);

            const newItems = Array.isArray(data.items)
                ? data.items
                : [];

            products = products.concat(newItems);
            nextCursor = data.next ?? null;

            updateProducts();
            updateLoadMoreButton();

        } catch (error) {
            const message = error.status === 500
                ? "The server has a problem. Please try again later."
                : error.status === 429
                    ? "The server is still busy. Please try again."
                    : "Products could not be loaded. Check your connection and try again.";

            showMessage(message, () => loadProducts(loadMore));

        } finally {
            productList.removeAttribute("aria-busy");
        }
    }

    function setupLoadMoreButton() {
        if (!productList) return;

        let button = document.querySelector("#load-more");

        if (!button) {
            button = createTextElement("button", "Show more");
            button.id = "load-more";
            button.type = "button";

            productList.insertAdjacentElement("afterend", button);
        }

        button.addEventListener("click", () => {
            if (nextCursor !== null && nextCursor !== undefined) {
                loadProducts(true);
            }
        });

        updateLoadMoreButton();
    }

    function updateLoadMoreButton() {
        const button = document.querySelector("#load-more");

        if (button) {
            button.hidden =
                nextCursor === null || nextCursor === undefined;
        }
    }

    if (productList && status) {
        setupLoadMoreButton();

        if (searchInput) {
            searchInput.addEventListener("input", updateProducts);
        }

        if (sortSelect) {
            sortSelect.addEventListener("change", updateProducts);
        }

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                activeFilter = button.dataset.filter;

                filterButtons.forEach(filterButton => {
                    filterButton.setAttribute(
                        "aria-pressed",
                        String(filterButton === button)
                    );
                });

                updateProducts();
            });
        });

        loadProducts();
        loadCustomerDetails();
    }
});