"use strict"

const iconMenu = document.querySelector('.menu__icon');
const menuBody = document.querySelector('.menu__body');

if (iconMenu) {
	iconMenu.addEventListener("click", function (e) {
		document.body.classList.toggle('_lock');
		iconMenu.classList.toggle('_active');
		menuBody.classList.toggle('_active');
	})
}

const menuLinks = document.querySelectorAll('.menu__link[data-goto]');
if (menuLinks.length > 0) {
	menuLinks.forEach(menuLink => {
		menuLink.addEventListener("click", onMenuLinkClick);
		});
	function onMenuLinkClick(e) {
		const menuLink = e.target;
		if(menuLink.dataset.goto && document.querySelector(menuLink.dataset.goto)) {
			const gotoBlock = document.querySelector(menuLink.dataset.goto);
			// Вычисляем положение блока с учётом высоты шапки
			const headerHeight = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
			const gotoBlockValue = gotoBlock.getBoundingClientRect().top + pageYOffset - headerHeight;

			if (iconMenu && iconMenu.classList.contains ('_active')) {
				document.body.classList.remove('_lock');
				iconMenu.classList.remove('_active');
				menuBody.classList.remove('_active');
			}
			//Плавная прокрутка
			window.scrollTo({
				top: gotoBlockValue,
				behavior: "smooth"
			});
			e.preventDefault();
		}
	}
}
// Кнопка «Наверх»
const scrollTopBtn = document.querySelector('.scroll-top');
if (scrollTopBtn) {
	window.addEventListener('scroll', () => {
		if (window.scrollY > 300) {
			scrollTopBtn.classList.add('_visible');
		} else {
			scrollTopBtn.classList.remove('_visible');
		}
	});
	scrollTopBtn.addEventListener('click', () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	});
}

if (menuLinks.length > 0) {
	window.addEventListener('scroll', highlightMenuOnScroll);
	window.addEventListener('load', highlightMenuOnScroll);

	function highlightMenuOnScroll() {
		const headerHeight = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
		const scrollPosition = window.scrollY + headerHeight + 50;

		menuLinks.forEach(menuLink => {
			const selector = menuLink.dataset.goto;
			const targetBlock = document.querySelector(selector);

			if (targetBlock) {
				const blockTop = targetBlock.offsetTop;
				const blockBottom = blockTop + targetBlock.offsetHeight;

				if (scrollPosition >= blockTop && scrollPosition < blockBottom) {
					menuLinks.forEach(link => link.classList.remove('menu__link_active'));
					menuLink.classList.add('menu__link_active');
				}
				}
		});
	}
}

//Попап-окна
const popupLinks = document.querySelectorAll('.popup-link');
const body = document.querySelector('body');
const lockPadding = document.querySelectorAll('.lock-padding')

let unlock = true;
const timeout = 500;

if (popupLinks.length > 0) {
	for(let index = 0; index < popupLinks.length; index++) {
		const popupLink = popupLinks[index];
		popupLink.addEventListener("click", function (e) {
			if (iconMenu && iconMenu.classList.contains('_active')) {
				iconMenu.classList.remove('_active');
				menuBody.classList.remove('_active');
				body.classList.remove('_lock');
			}
			const popupName = popupLink.getAttribute('href').replace('#', '');
			const curentPopup = document.getElementById(popupName);

			if (popupName === 'popup-order') {
				setOrderProduct(popupLink, curentPopup);
			}

			popupOpen(curentPopup);
			e.preventDefault();
		});
	}
}

function setOrderProduct(triggerBtn, orderPopup) {
	if (!orderPopup) return;

	let productName = 'Товар по акции';
	const parentCard = triggerBtn.closest('.card');
	const parentSlide = triggerBtn.closest('.main-slider__slide');

	if (parentCard) {
		const titleEl = parentCard.querySelector('.card__title');
		if (titleEl) productName = titleEl.textContent.trim();
	} else if (parentSlide) {
		const slideTitleEl = parentSlide.querySelector('.main-slider__title');
		if (slideTitleEl) productName = slideTitleEl.textContent.trim();
	}

	const productNameSpan = orderPopup.querySelector('.popup__product-name');
	const productHiddenInput = orderPopup.querySelector('.form__product-input');

	if (productNameSpan) {
		productNameSpan.textContent = productName;
	}
	if (productHiddenInput) {
		productHiddenInput.value = productName;
	}
}

const popupCloseIcon = document.querySelectorAll('.close-popup');
if (popupCloseIcon.length > 0) {
	for (let index = 0; index < popupCloseIcon.length; index++) {
		const el = popupCloseIcon[index];
		el.addEventListener('click', function (e) {
			popupClose(el.closest('.popup'));
			e.preventDefault();
		})
	}
}
function popupOpen(curentPopup) {
	if (curentPopup && unlock) {
		const popupActive = document.querySelector('.popup.open');
		if (popupActive) {
			popupClose(popupActive, false);
		} else {
			bodyLock();
		}
		curentPopup.classList.add('open');
		curentPopup.addEventListener("click", function(e) {
			if (!e.target.closest('.popup__content')) {
				popupClose(e.target.closest('.popup'));
			}
		})
	}
}

function popupClose(popupActive, doUnlock = true) {
	if (unlock) {
		popupActive.classList.remove('open');
		if (doUnlock) {
			bodyUnLock();
		}
	}
}

function bodyLock() {
	const lockPaddingValue = window.innerWidth - document.querySelector('.wrapper').offsetWidth + 'px';

	if(lockPadding.length > 0) {
		for (let index = 0; index < lockPadding.length; index++) {
			const el = lockPadding[index];
			el.style.paddingRight = lockPaddingValue;
		}
	}
	body.style.paddingRight = lockPaddingValue;
	body.classList.add('_lock');

	unlock = false;
	setTimeout(function() {
		unlock = true;
	}, timeout);
}

function bodyUnLock() {
	setTimeout(function() {
		if (lockPadding.length > 0) {
			for (let index = 0; index < lockPadding.length; index++) {
				const el = lockPadding[index];
				el.style.paddingRight = '0px';
			}
		}
		body.style.paddingRight = '0px';
		if (!iconMenu || !iconMenu.classList.contains('_active')) {
			body.classList.remove('_lock');
		}
	}, timeout);

	unlock = false;
	setTimeout(function() {
		unlock = true;
	}, timeout);
}

document.addEventListener('keydown', function(e) {
	if (e.which === 27) {
		const popupActive = document.querySelector('.popup.open');
		if (popupActive) {
				popupClose(popupActive);
		}
	}
});

// Валидация форм
const forms = document.querySelectorAll('.form');

if (forms.length > 0) {
	forms.forEach(form => {
		form.addEventListener('submit', formSend);

		const inputs = form.querySelectorAll('._req');
		inputs.forEach(input => {
			input.addEventListener('input', function (){
				formRemoveError(input);
				})
				if (input.getAttribute("type") === "checkbox") {
					input.addEventListener('change', function () {
						formRemoveError(input);
					})
				}
		})
	})
}

async function formSend(e) {
			e.preventDefault();
			const currentForm = e.target;
			let error = formValidate(currentForm);

			let formData = new FormData(currentForm)

			if(error === 0) {
				currentForm.classList.add('_sending')

				let statusBox = currentForm.querySelector('.form__status');
				if (!statusBox) {
					statusBox = document.createElement('div');
					statusBox.className = 'form__status';
					currentForm.appendChild(statusBox);
				}
				statusBox.className = 'form__status';
				statusBox.textContent = '';

				try {
			// Для реального PHP-хостинга раскомментируй блок fetch ниже:
			/*
			let response = await fetch('sendmail.php', {
				method: 'POST',
				body: formData
			});
			if (!response.ok) {
				throw new Error('Ошибка сервера: ' + response.status);
			}
			let result = await response.json();
			*/

			// Демо-имитация отправки для GitHub Pages (задержка 1 сек)}
					await new Promise(resolve => setTimeout(resolve, 1000));

					console.log('Данные формы собраны (FormData):');
					for (let [key, value] of formData.entries()) {
						console.log(`${key}: ${value}`);
					}

					statusBox.textContent = currentForm.id === 'form-order'
					? 'Спасибо! заказ принят, менеджер свяжется с вами в течение 15 минут.'
					: 'Вы успешно вошли в личный кабинет!';
					statusBox.classList.add('_success');

					currentForm.reset();
					if (typeof resetCustomSelects === 'function') {
						resetCustomSelects(currentForm);
					}

					// Через 2.5 секунды плавно закрываем попап и очищаем сообщение
					setTimeout(() => {
						const parentPopup = currentForm.closest('.popup');
						if (parentPopup && typeof popupClose === 'function') {
							popupClose(parentPopup);
						}
						statusBox.className = 'form__status';
						statusBox.textContent = '';
					}, 2500);
			} catch (err) {
						statusBox.textContent = 'Ошибка при отправке формы. Попробуйте позже.';
						statusBox.classList.add('_error-msg');
			} finally {
				currentForm.classList.remove('_sending');
			}
		} else {
			const firstError = currentForm.querySelector('._error');
			if (firstError) {
				firstError.focus();
			}
		}
}
function formValidate(form) {
			let error = 0;
			let formReq = form.querySelectorAll('._req');

			for (let index = 0; index < formReq.length; index++) {
				const input = formReq[index];
				formRemoveError(input);

				if (input.classList.contains('_email')) {
					if (emailTest(input)) {
						formAddError(input);
						error++;
					}
				} else if (input.classList.contains('_phone')) {
					if (phoneTest(input)) {
							formAddError(input);
							error++;
					}
				} else if (input.getAttribute("type") === "checkbox" && input.checked === false) {
					formAddError(input);
					error++;
				}else {
						if(input.value.trim() === '') {
							formAddError(input);
							error++;
						}
				}
			}
			return error;
}

function formAddError(input) {
			input.parentElement.classList.add('_error');
			input.classList.add('_error');
}

function formRemoveError(input) {
			input.parentElement.classList.remove('_error');
			input.classList.remove('_error');
}

// Проверка E-mail регулярным выражением
function emailTest(input) {
	return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(input.value);
}

// Проверка телефона (должно быть от 10 до 15 цифр)
function phoneTest(input) {
			const digits = input.value.replace(/\D/g, '');
		return digits.length < 10 || digits.length > 15;
}

//Инициализация главного слайдера Swiper
const mainSlider = document.querySelector('.main-slider__body');

if (mainSlider) {
	new Swiper(mainSlider, {
				loop: true,
				speed: 600,
				spaceBetween: 30,
				autoHeight: true,
				keyboard: {
					enabled: true,
					onlyInViewport: true,
				},
				autoplay: {
					delay:4000,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				},
				pagination: {
					el: '.main-slider__pagination',
					clickable: true,
				},
				navigation: {
					nextEl: '.main-slider__arrow_next',
					prevEl: '.main-slider__arrow_prev'
				},
	});
}
// Спойлеры и аккордеоны
const spollersArray = document.querySelectorAll('[data-spollers]');
if (spollersArray.length > 0) {
	// Получение обычных спойлеров
	const spollersRegular = Array.from(spollersArray).filter(function (item, index, self) {
		return !item.dataset.spollers.split(",")[0];
	});
	// Инициализация обычных спойлеров
	if (spollersRegular.length > 0) {
		initSpollers(spollersRegular);
	}
	// Получение спойлеров с медиа-запросами
	const spollersMedia = Array.from(spollersArray).filter(function (item, index, self) {
		return item.dataset.spollers.split(",")[0];
	});
	// Инициализация спойлеров с медиа-запросами
	if (spollersMedia.length > 0) {
		const breakpointsArray = [];
		spollersMedia.forEach(item => {
			const params = item.dataset.spollers;
			const breakpoint = {};
			const paramsArray = params.split(",");
			breakpoint.value = paramsArray[0];
			breakpoint.type = paramsArray[1] ? paramsArray[1].trim() : "max";
			breakpoint.item = item;
			breakpointsArray.push(breakpoint);
		});
// Получаем уникальные брейкпоинты
let mediaQueries = breakpointsArray.map(function (item) {
			return '(' + item.type + "-width:" + item.value + "px)," + item.value + ',' + item.type;
		});
mediaQueries = mediaQueries.filter(function (item, index, self) {
	return self.indexOf(item) === index;
});
//Работаем с каждым брейкпоинтам
mediaQueries.forEach(breakpoint => {
			const paramsArray = breakpoint.split(",");
			const mediaBreakpoint = paramsArray[1];
			const mediaType = paramsArray[2];
			const matchMedia = window.matchMedia(paramsArray[0]);
			//Объекты с нужными условиями
			const spollersArray = breakpointsArray.filter(function(item) {
				if (item.value === mediaBreakpoint && item.type === mediaType) {
					return true;
				}
			});
			//Событие
			matchMedia.addEventListener("change", function() {
				initSpollers(spollersArray, matchMedia);
			});
			initSpollers(spollersArray,matchMedia);
});
}
//Инициализация
function initSpollers(spollersArray, matchMedia = false) {
	spollersArray.forEach(spollersBlock => {
		spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
		if (matchMedia.matches || !matchMedia) {
			spollersBlock.classList.add('_init');
			initSpollerBody(spollersBlock);
			spollersBlock.addEventListener("click", setSpollerAction);
		} else {
			spollersBlock.classList.remove('_init');
			initSpollerBody(spollersBlock, false);
			spollersBlock.removeEventListener("click", setSpollerAction);
		}
	});
}
//Работа с контентом
function initSpollerBody(spollersBlock, hideSpollerBody = true) {
	const spollerTitles = spollersBlock.querySelectorAll('[data-spoller]');
	if (spollerTitles.length > 0) {
		spollerTitles.forEach(spollerTitle => {
			if (hideSpollerBody) {
						spollerTitle.removeAttribute('tabindex');
						if (!spollerTitle.classList.contains('_active')) {
							spollerTitle.nextElementSibling.hidden = true;
						}
					} else {
						spollerTitle.setAttribute('tabindex', '-1');
						spollerTitle.nextElementSibling.hidden = false;
					}
			});
		}
}

function setSpollerAction(e) {
	const el = e.target;
	if (el.hasAttribute('data-spoller') || el.closest('[data-spoller]')) {
		const spollerTitle = el.hasAttribute('data-spoller') ? el : el.closest('[data-spoller]');
		const spollersBlock = spollerTitle.closest('[data-spollers]');
		const oneSpoller = spollersBlock.hasAttribute('data-one-spoller') ? true : false;
		if (!spollersBlock.querySelectorAll('._slide').length) {
			if (oneSpoller && !spollerTitle.classList.contains('_active')) {
				hideSpollersBody(spollersBlock);
			}
			spollerTitle.classList.toggle('_active');
			_slideToggle(spollerTitle.nextElementSibling, 500);
		}
		e.preventDefault();
	}
}

function hideSpollersBody(spollersBlock) {
	const spollerActiveTitle = spollersBlock.querySelector('[data-spoller]._active');
	if (spollerActiveTitle) {
		spollerActiveTitle.classList.remove('_active');
		_slideUp(spollerActiveTitle.nextElementSibling, 500);
	}
}
}

let _slideUp = (target, duration = 500) => {
	if (!target.classList.contains('_slide')) {
		target.classList.add('_slide');
		target.style.transitionProperty = 'height, margin, padding';
		target.style.transitionDuration = duration + 'ms';
		target.style.height = target.offsetHeight + 'px';
		target.offsetHeight;
		target.style.overflow = 'hidden';
		target.style.height = 0;
		target.style.paddingTop = 0;
		target.style.paddingBottom = 0;
		target.style.marginTop = 0;
		target.style.marginBottom = 0;
		window.setTimeout(() => {
			target.hidden = true;
			target.style.removeProperty('height');
			target.style.removeProperty('padding-top');
			target.style.removeProperty('padding-bottom');
			target.style.removeProperty('margin-top');
			target.style.removeProperty('margin-bottom');
			target.style.removeProperty('overflow');
			target.style.removeProperty('transition-duration');
			target.style.removeProperty('transition-property');
			target.classList.remove('_slide');
		}, duration);
	}
}

let _slideDown = (target, duration = 500) => {
	if (!target.classList.contains('_slide')) {
		target.classList.add('_slide');
		if (target.hidden) {
			target.hidden = false;
		}
		let height = target.offsetHeight;
		target.style.overflow = 'hidden';
		target.style.height = 0;
		target.style.paddingTop = 0;
		target.style.paddingBottom = 0;
		target.style.marginTop = 0;
		target.style.marginBottom = 0;
		target.offsetHeight;
		target.style.transitionProperty = 'height, margin, padding';
		target.style.transitionDuration = duration + 'ms';
		target.style.height = height + 'px';
		target.style.removeProperty('padding-top');
		target.style.removeProperty('padding-bottom');
		target.style.removeProperty('margin-top');
		target.style.removeProperty('margin-bottom');
		window.setTimeout(() => {
			target.style.removeProperty('height');
			target.style.removeProperty('overflow');
			target.style.removeProperty('transition-duration');
			target.style.removeProperty('transition-property');
			target.classList.remove('_slide');
		}, duration);
	}
}
let _slideToggle = (target, duration = 500) => {
	if (target.hidden) {
		return _slideDown(target, duration);
	} else {
		return _slideUp(target, duration);
	}
}
// Табы (с поддержкой data-tabs="650" и data-tabs-hash)
const tabs = document.querySelectorAll('[data-tabs]');
let tabsActiveHash = [];

if (tabs.length > 0) {
	const hash = location.hash.replace('#', '');
	if (hash.startsWith('tab-')) {
		tabsActiveHash = hash.replace('tab-', '').split('-');
	}
	tabs.forEach((tabsBlock, index) => {
		tabsBlock.classList.add('_tab-init');
		tabsBlock.setAttribute('data-tabs-index', index);
		tabsBlock.addEventListener('click', setTabsAction);
		initTabs(tabsBlock);
	});
// Отслеживаем брейкпоинт для превращения в спойлеры
	let mediaQueriesArray = [];
	tabs.forEach(tabsBlock => {
		const breakpoint = tabsBlock.dataset.tabs;
		if (breakpoint) {
			mediaQueriesArray.push({
				value: breakpoint,
				item: tabsBlock,
				matchMedia: window.matchMedia(`(max-width: ${breakpoint}px)`)
			});
		}
	});
	mediaQueriesArray.forEach(mdItem => {
		mdItem.matchMedia.addEventListener('change',() => {
			setTitlePosition(mdItem.item, mdItem.matchMedia);
		});
		setTitlePosition(mdItem.item, mdItem.matchMedia);
	})
}
function setTitlePosition(tabsBlock, matchMedia) {
	const tabsTitles = tabsBlock.querySelectorAll('[data-tabs-title]');
	const tabsContent = tabsBlock.querySelectorAll('[data-tabs-item]');
	const tabsNavigation = tabsBlock.querySelector('[data-tabs-titles]');
	if (matchMedia.matches) {
		tabsBlock.classList.add('_tab-spoller');
		tabsContent.forEach((tabsContentItem, index) => {
			if (tabsTitles[index]) {
				tabsContentItem.before(tabsTitles[index]);
			}
		});
	} else {
		tabsBlock.classList.remove('_tab-spoller');
		tabsTitles.forEach(tabsTitle => {
			tabsNavigation.append(tabsTitle);
		});
	}
	setTabsStatus(tabsBlock);
}

function initTabs(tabsBlock) {
	let tabsTitles = tabsBlock.querySelectorAll('[data-tabs-titles] > *');
	let tabsContent = tabsBlock.querySelectorAll('[data-tabs-body] > *');
	const tabsBlockIndex = tabsBlock.dataset.tabsIndex;
	const tabsActiveHashBlock = tabsActiveHash[0] == tabsBlockIndex;

	if (tabsActiveHashBlock) {
		const tabsActiveTitle = tabsBlock.querySelector('[data-tabs-titles] > ._tab-active');
		if (tabsActiveTitle) tabsActiveTitle.classList.remove('_tab-active');
	}

	if (tabsContent.length > 0) {
		tabsContent.forEach((tabsContentItem, index) => {
			if (tabsTitles[index]) {
				tabsTitles[index].setAttribute('data-tabs-title', '');
				tabsContentItem.setAttribute('data-tabs-item', '');

				if (tabsActiveHashBlock && index == tabsActiveHash[1]) {
					tabsTitles[index].classList.add('_tab-active');
				}
				tabsContentItem.hidden = !tabsTitles[index].classList.contains('_tab-active');
			}
		});
	}
}

function setTabsStatus(tabsBlock) {
	let tabsTitles = tabsBlock.querySelectorAll('[data-tabs-title]');
	let tabsContent = tabsBlock.querySelectorAll('[data-tabs-item]');
	const tabsBlockIndex = tabsBlock.dataset.tabsIndex;

	function isTabsAnamate(tabsBlock) {
		if (tabsBlock.hasAttribute('data-tabs-animate')) {
			return tabsBlock.dataset.tabsAnimate > 0 ? Number(tabsBlock.dataset.tabsAnimate) : 500;
		}
	}
	const tabsBlockAnimate = isTabsAnamate(tabsBlock);

	if (tabsContent.length > 0) {
		const isHash = tabsBlock.hasAttribute('data-tabs-hash');
		tabsContent.forEach((tabsContentItem, index) => {
			if (tabsTitles[index].classList.contains('_tab-active')) {
				if (tabsBlockAnimate || tabsBlock.classList.contains('_tab-spoller')) {
					_slideDown(tabsContentItem, tabsBlockAnimate || 400);
				} else {
					tabsContentItem.hidden = false;
				}
				if (isHash && !tabsContentItem.closest('.popup')) {
					history.replaceState(null, null, `#tab-${tabsBlockIndex}-${index}`);
				}
			} else {
				if (tabsBlockAnimate || tabsBlock.classList.contains ('_tab-spoller')) {
					_slideUp(tabsContentItem, tabsBlockAnimate || 400);
				} else {
					tabsContentItem.hidden = true;
				}
			}
		});
	}
}

function setTabsAction(e) {
	const el = e.target;
	if (el.closest('[data-tabs-title]')) {
		const tabTitle = el.closest('[data-tabs-title]');
		const tabsBlock = tabTitle.closest('[data-tabs]');
		if (!tabTitle.classList.contains('_tab-active') && !tabsBlock.querySelector('._slide')) {
			let tabActiveTitle = tabsBlock.querySelectorAll('[data-tabs-title]._tab-active');
			tabActiveTitle.forEach(item => item.classList.remove('_tab-active'));
			tabTitle.classList.add('_tab-active');
			setTabsStatus(tabsBlock);
			lazyScrollCheck();
		}
		e.preventDefault();
	}
}

// Звёздный рейтинг
const ratings = document.querySelectorAll('.rating');
if (ratings.length > 0) {
	initRatings();
}

//Основная функция
	function initRatings() {
		let ratingActive, ratingValue;
	//Пробегаемя по всем рейтингам на странице
		for (let index = 0; index < ratings.length; index++) {
			const rating = ratings[index];
			initRating(rating);
	}

	//Инициализируем конкретный рейтинг
		function initRating(rating) {
			initRatingVars(rating);

			setRatingActiveWidth();

			if (rating.classList.contains('rating_set')) {
				setRating(rating);
		}
	}
	//Инициализация переменных
	function initRatingVars(rating) {
		ratingActive = rating.querySelector('.rating__active');
		ratingValue = rating.querySelector('.rating__value');
	}
	//Изменяем ширину активных звёзд
	function setRatingActiveWidth(index = ratingValue.innerHTML) {
		const ratingActiveWidth = index / 0.05;
		ratingActive.style.width = `${ratingActiveWidth}%`;
	}
	//Возможность указать оценку
	function setRating(rating) {
		const ratingItems = rating.querySelectorAll('.rating__item');
		for (let index = 0; index < ratingItems.length; index++) {
			const ratingItem = ratingItems[index];
			ratingItem.addEventListener("mouseenter", function(e) {
				initRatingVars(rating);
				setRatingActiveWidth(ratingItem.value);
			});
			ratingItem.addEventListener("mouseleave", function(e) {
				setRatingActiveWidth();
			});
			ratingItem.addEventListener("click", function(e) {
				initRatingVars(rating);

				if (rating.dataset.ajax) {
					setRatingValue(ratingItem.value, rating);
				} else {
					ratingValue.innerHTML = index +1;
					setRatingActiveWidth();
				}
			});
		}
	}
}
//Анимация при скролле
const animItems = document.querySelectorAll('._anim-items');

if (animItems.length > 0) {
	window.addEventListener('scroll', animOnScroll);
	function animOnScroll() {
		for (let index = 0; index < animItems.length; index++) {
			const animItem = animItems[index];
			const animItemHeight = animItem.offsetHeight;
			const animItemOffset = offset(animItem).top;
			const animStart = 4;

			let animItemPoint = window.innerHeight - animItemHeight / animStart;
			if (animItemHeight > window.innerHeight) {
				animItemPoint = window.innerHeight - window.innerHeight / animStart;
			}

			if ((pageYOffset > animItemOffset - animItemPoint) && pageYOffset < (animItemOffset + animItemHeight)) {
				animItem.classList.add('_active');
			} else {
				if (!animItem.classList.contains('_anim-no-hide')) {
					animItem.classList.remove('_active');
				}
			}
		}
	}
	function offset(el) {
		const rect = el.getBoundingClientRect(),
			scrollLeft = window.pageXOffset || document.documentElement.scrollLeft,
			scrollTop = window.pageYOffset || document.documentElement.scrollTop;
			return { top: rect.top + scrollTop, left: rect.left + scrollLeft};
	}
	setTimeout(() => {
		animOnScroll();
	}, 300);
}
//Ленивая загрузка изображений (Lazy Loading)
const lazyImages = document.querySelectorAll('img[data-src]');
const windowHeight = document.documentElement.clientHeight;

if (lazyImages.length > 0) {
	window.addEventListener('scroll', lazyScroll);
	window.addEventListener('resize', lazyScrollCheck);
	lazyScrollCheck();
}
function lazyScroll() {
	if (document.querySelectorAll('img[data-src]').length > 0) {
		lazyScrollCheck();
	}
}
function lazyScrollCheck() {
	lazyImages.forEach(img => {
		if (img.dataset.src && img.offsetParent !== null) {
			const imgPosition = img.getBoundingClientRect().top + pageYOffset - 100;
			if (pageYOffset > imgPosition - windowHeight) {
				img.src = img.dataset.src;
				img.removeAttribute('data-src');

				img.addEventListener('load', () => {
					img.classList.add('_loaded');
					const wrap = img.closest('.card__image-wrap');
					if (wrap) {
						wrap.classList.add('_loaded');
					}
				});
			}
		}
	});
}

// Маска ввода телефона (+7 (___) ___-__-__)
const phoneInputs = document.querySelectorAll('._phone');

if (phoneInputs.length > 0) {
	phoneInputs.forEach(input => {
		input.addEventListener('input', onPhoneInput);
		input.addEventListener('keydown', onPhoneKeyDown);
	});
}

function onPhoneInput(e) {
	const input = e.target;
	let digits = input.value.replace(/\D/g, '');

	if (!digits) {
		input.value = '';
		return;
	}

	if (['7', '8', '9'].includes(digits[0])) {
		if (digits[0] === '9') digits = '7' + digits;
		const firstSymbols = digits[0] === '8' ? '8' : '+7';
		let formatted = firstSymbols + ' ';
		if (digits.length > 1) {
			formatted += '(' + digits.substring(1, 4);
		}
		if (digits.length >= 5) {
			formatted += ') ' + digits.substring(4, 7);
		}
		if (digits.length >= 8) {
			formatted += '-' + digits.substring(7, 9);
		}
		if (digits.length >= 10) {
			formatted += '-' + digits.substring(9, 11);
		}
		input.value = formatted;
	} else {
		input.value = '+' + digits.substring(0, 15);
	}
}

function onPhoneKeyDown(e) {
	const input = e.target;
	if (e.key === 'Backspace' && input.value.replace(/\D/g, '').length === 1) {
		input.value = '';
	}
}

// Кастомный выпадающий список (<select data-custom-select>)
const customSelects = document.querySelectorAll('select[data-custom-select]');

if (customSelects.length > 0) {
	customSelects.forEach(select => initCustomSelect(select));

	document.addEventListener('click', (e) => {
		if (!e.target.closest('.select')) {
			closeAllSelects();
		}
	});
}

function initCustomSelect(originalSelect) {
	originalSelect.style.display = 'none';

	const selectWrapper = document.createElement('div');
	selectWrapper.className = 'select';

	const selectItem = document.createElement('div');
	selectItem.className = 'select__item';

	const selectTitle = document.createElement('button');
	selectTitle.type = 'button';
	selectTitle.className = 'select__title';

	const selectValue = document.createElement('span');
	selectValue.className = 'select__value';
	selectValue.textContent = originalSelect.options[originalSelect.selectedIndex].text;

	const selectOptions = document.createElement('div');
	selectOptions.className = 'select__options';

	Array.from(originalSelect.options).forEach((option, index) => {
		const optionBtn = document.createElement('button');
		optionBtn.type = 'button';
		optionBtn.className = 'select__option';
		optionBtn.textContent = option.text;
		optionBtn.dataset.value = option.value;

		if (index === originalSelect.selectedIndex) {
			optionBtn.classList.add('_selected');
		}

		optionBtn.addEventListener('click', () => {
			originalSelect.value = option.value;
			selectValue.textContent = option.text;

			selectOptions.querySelectorAll('.select__option').forEach(btn => btn.classList.remove('_selected'));
			optionBtn.classList.add('_selected');

			selectWrapper.classList.remove('_select-open');
		});

		selectOptions.append(optionBtn);
	});

	selectTitle.addEventListener('click', () => {
		const isOpen = selectWrapper.classList.contains('_select-open');
		closeAllSelects();
		if (!isOpen) {
			selectWrapper.classList.add('_select-open');
		}
	});

	selectTitle.append(selectValue);
	selectItem.append(selectTitle, selectOptions);
	selectWrapper.append(selectItem);
	originalSelect.after(selectWrapper);
}

function closeAllSelects() {
	document.querySelectorAll('.select._select-open').forEach(sel => {
		sel.classList.remove('_select-open');
	});
}

function resetCustomSelects(form) {
	const selects = form.querySelectorAll('select[data-custom-select]');
	selects.forEach(originalSelect => {
		const selectWrapper = originalSelect.nextElementSibling;
		if (selectWrapper && selectWrapper.classList.contains('select')) {
			const defaultOption = originalSelect.options[originalSelect.selectedIndex];
			const valueSpan = selectWrapper.querySelector('.select__value');
			if (valueSpan && defaultOption) {
				valueSpan.textContent = defaultOption.text;
			}
			const optionBtns = selectWrapper.querySelectorAll('.select__option');
			optionBtns.forEach((btn, idx) => {
				btn.classList.toggle('_selected', idx === originalSelect.selectedIndex);
			});
		}
	});
}

// Анимация цифровых счётчиков при скролле (data-digits-counter)
function digitsCountersInit(digitsCountersItems) {
			let digitsCounters = digitsCountersItems ? digitsCountersItems : document.querySelectorAll('[data-digits-counter]');
			if (digitsCounters.length > 0) {
				digitsCounters.forEach(digitsCounter => {
					digitsCountersAnimate(digitsCounter);
				});
			}
}

function digitsCountersAnimate(digitsCounter) {
	let startTimestamp = null;
	const duration = parseInt(digitsCounter.dataset.digitsCounterSpeed) ? parseInt(digitsCounter.dataset.digitsCounterSpeed) : 1000;
	const startValue = parseInt(digitsCounter.innerHTML);
	const startPosition = 0;

	const step = (timestamp) => {
		if (!startTimestamp) startTimestamp = timestamp;
		const progress = Math.min((timestamp - startTimestamp) / duration, 1);
		digitsCounter.innerHTML = Math.floor(progress * (startPosition + startValue));
		if (progress < 1) {
			window.requestAnimationFrame(step);
		}
	};
	window.requestAnimationFrame(step);
}

// Запуск счётчиков при появлении блока в области видимости
const statsSection = document.querySelector('.stats');
if (statsSection) {
	const observer = new IntersectionObserver((entries, observer) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const targetElement = entry.target;
				const digitsCountersItems = targetElement.querySelectorAll('[data-digits-counter]');
				if (digitsCountersItems.length > 0) {
					digitsCountersInit(digitsCountersItems);
				}
				//Отключаем наблюдение, чтобы анимация сработала один раз
				observer.unobserve(targetElement);
			}
		});
	},{
		threshold: 0.3
	});
	observer.observe(statsSection);
}

// =========================================================================
	// 15. ПАРАЛЛАКС ОТ ДВИЖЕНИЯ МЫШИ (MOUSE PARALLAX)
	// =========================================================================
function initMouseParallax() {
	const parallaxItems = document.querySelectorAll('[data-prlx-mouse]');
	if (!parallaxItems.length) return;

	parallaxItems.forEach(el => {
		const parentWrapper = el.closest('.main-slider__slide') || el.parentElement;

		const paramCx = Number(el.dataset.prlxCx) || 30;
		const paramCy = Number(el.dataset.prlxCy) || 30;
		const directionX = el.hasAttribute('data-prlx-dxr') ? -1 : 1;
		const directionY = el.hasAttribute('data-prlx-dyr') ? -1 : 1;
		const paramSpeed = Number(el.dataset.prlxSpeed) || 40;

		let positionX = 0, positionY = 0;
		let coordXprocent = 0, coordYprocent = 0;

		function setMouseParallaxStyle() {
			const distX = coordXprocent - positionX;
			const distY = coordYprocent - positionY;

			positionX = positionX + (distX * paramSpeed / 1000);
			positionY = positionY + (distY * paramSpeed / 1000);

			el.style.transform = `translate3d(${directionX * positionX / (paramCx / 10)}%, ${directionY * positionY / (paramCy / 10)}%, 0)`;

			requestAnimationFrame(setMouseParallaxStyle);
		}
		setMouseParallaxStyle();

		parentWrapper.addEventListener('mousemove', function (e) {
			const rect = parentWrapper.getBoundingClientRect();
			const coordX = e.clientX - rect.left - rect.width / 2;
			const coordY = e.clientY - rect.top - rect.height / 2;

			coordXprocent = (coordX / rect.width) * 100;
			coordYprocent = (coordY / rect.height) * 100;
		});

		parentWrapper.addEventListener('mouseleave', function () {
			coordXprocent = 0;
			coordYprocent = 0;
		});
	});
}
initMouseParallax();