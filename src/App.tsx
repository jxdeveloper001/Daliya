import { createContext, useContext, useEffect, useMemo, useRef, useState, type TransitionEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
ArrowLeft, ArrowRight, BadgePercent, Bookmark, Check, ChevronDown, CreditCard,
Home, Leaf, Lock, LogOut, Mail, MapPin, Menu, Minus, Package, Phone, Plus, RotateCcw,
Search, ShoppingBasket, ShoppingCart, Trash2, Truck, User as UserIcon, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { tr, productName, weightLabel as wl, bnNum, takaLang, type Lang } from "./i18n";

import aboutBasketImg from "./assets/hero.webp";
import heroMarketImg from "./assets/hero-market.jpg";
import heroBanner1VegetablesImg from "./assets/hero-banner-1-vegetables.jpg";
import heroBanner2FruitsImg from "./assets/hero-banner-2-fruits.jpg";
import heroBanner3DailyBazarImg from "./assets/hero-banner-3-daily-bazar.jpg";
import heroBanner4DeliveryImg from "./assets/hero-banner-4-delivery.jpg";
import heroBanner5MeatImg from "./assets/hero-banner-5-meat.jpg";
import heroBanner6GroceryOfferImg from "./assets/hero-banner-6-grocery-offer.jpg";
import heroBanner7FreeDeliveryImg from "./assets/hero-banner-7-free-delivery.jpg";
import capsicumImg from "./assets/capsicum.jpg";
import topokkiImg from "./assets/topokki.png";
import bananaImg from "./assets/banana.jpg";
import avocadoImg from "./assets/avocado.jpg";
import riceImg from "./assets/rice.jpg";
import milkImg from "./assets/milk.webp";
import lemonImg from "./assets/lemon.jpg";
import teaImg from "./assets/tea.jpg";
import chipsImg from "./assets/chips.jpg";
import beefImg from "./assets/beef.webp";
import honeyImg from "./assets/honey.webp";
import oilImg from "./assets/oil.webp";
import chickenImg from "./assets/chicken.jpg";
import broccoliImg from "./assets/broccoli.webp";
import eggsImg from "./assets/eggs.jpg";
import tomatoImg from "./assets/tomato.webp";
import potatoImg from "./assets/potato.jpg";
import onionImg from "./assets/onion.jpg";
import carrotImg from "./assets/carrot.jpg";
import cucumberImg from "./assets/cucumber.jpg";
import appleImg from "./assets/apple.jpg";
import orangeImg from "./assets/orange.jpg";
import mangoImg from "./assets/mango.jpg";
import grapesImg from "./assets/grapes.jpg";
import miniketRiceImg from "./assets/miniket-rice.jpg";
import lentilsImg from "./assets/lentils.jpg";
import cheeseImg from "./assets/cheese.jpg";
import yogurtImg from "./assets/yogurt.jpg";
import butterImg from "./assets/butter.jpg";
import orangeJuiceImg from "./assets/orange-juice.jpg";
import coffeeImg from "./assets/coffee.jpg";
import hilsaImg from "./assets/hilsa.jpg";
import shrimpImg from "./assets/shrimp.jpg";
import sugarImg from "./assets/sugar.jpg";
import turmericImg from "./assets/turmeric.jpg";
import noodlesImg from "./assets/noodles.jpg";
import cauliflowerImg from "./assets/cauliflower.jpg";
import cabbageImg from "./assets/cabbage.jpg";
import eggplantImg from "./assets/eggplant.jpg";
import pumpkinImg from "./assets/pumpkin.jpg";
import greenChiliImg from "./assets/green-chili.jpg";
import garlicImg from "./assets/garlic.jpg";
import gingerImg from "./assets/ginger.jpg";
import spinachImg from "./assets/spinach.jpg";
import pineappleImg from "./assets/pineapple.jpg";
import watermelonImg from "./assets/watermelon.jpg";
import papayaImg from "./assets/papaya.jpg";
import strawberryImg from "./assets/strawberry.jpg";
import kiwiImg from "./assets/kiwi.jpg";
import pearImg from "./assets/pear.jpg";
import guavaImg from "./assets/guava.jpg";
import coconutImg from "./assets/coconut.jpg";
import attaFlourImg from "./assets/atta-flour.jpg";
import brownRiceImg from "./assets/brown-rice.jpg";
import oatsImg from "./assets/oats.jpg";
import chickpeasImg from "./assets/chickpeas.jpg";
import moongDalImg from "./assets/moong-dal.jpg";
import semolinaImg from "./assets/semolina.jpg";
import paneerImg from "./assets/paneer.jpg";
import creamImg from "./assets/cream.jpg";
import condensedMilkImg from "./assets/condensed-milk.jpg";
import milkPowderImg from "./assets/milk-powder.jpg";
import iceCreamImg from "./assets/ice-cream.jpg";
import gheeImg from "./assets/ghee.jpg";
import mangoJuiceImg from "./assets/mango-juice.jpg";
import colaImg from "./assets/cola.jpg";
import mineralWaterImg from "./assets/mineral-water.jpg";
import coconutWaterImg from "./assets/coconut-water.jpg";
import appleJuiceImg from "./assets/apple-juice.jpg";
import blackTeaImg from "./assets/black-tea.jpg";
import muttonImg from "./assets/mutton.jpg";
import wholeChickenImg from "./assets/whole-chicken.jpg";
import rohuFishImg from "./assets/rohu-fish.jpg";
import crabImg from "./assets/crab.jpg";
import sausageImg from "./assets/sausage.jpg";
import salmonImg from "./assets/salmon.jpg";
import saltImg from "./assets/salt.jpg";
import chiliPowderImg from "./assets/chili-powder.jpg";
import mustardOilImg from "./assets/mustard-oil.jpg";
import soySauceImg from "./assets/soy-sauce.jpg";
import ketchupImg from "./assets/ketchup.jpg";
import peanutButterImg from "./assets/peanut-butter.jpg";
import biscuitsImg from "./assets/biscuits.jpg";
import chocolateImg from "./assets/chocolate.jpg";
import cashewImg from "./assets/cashew.jpg";
import datesImg from "./assets/dates.jpg";
import sweetPotatoImg from "./assets/sweet-potato.jpg";
import beetrootImg from "./assets/beetroot.jpg";
import radishImg from "./assets/radish.jpg";
import bitterGourdImg from "./assets/bitter-gourd.jpg";
import bottleGourdImg from "./assets/bottle-gourd.jpg";
import okraImg from "./assets/okra.jpg";
import longBeansImg from "./assets/long-beans.jpg";
import greenBeansImg from "./assets/green-beans.jpg";
import greenPeasImg from "./assets/green-peas.jpg";
import mushroomImg from "./assets/mushroom.jpg";
import sweetCornImg from "./assets/sweet-corn.jpg";
import redChiliImg from "./assets/red-chili.jpg";
import springOnionImg from "./assets/spring-onion.jpg";
import corianderLeavesImg from "./assets/coriander-leaves.jpg";
import mintLeavesImg from "./assets/mint-leaves.jpg";
import pointedGourdImg from "./assets/pointed-gourd.jpg";
import drumstickImg from "./assets/drumstick.jpg";
import rawBananaImg from "./assets/raw-banana.jpg";
import dragonFruitImg from "./assets/dragon-fruit.jpg";
import lycheeImg from "./assets/lychee.jpg";
import jackfruitImg from "./assets/jackfruit.jpg";
import pomegranateImg from "./assets/pomegranate.jpg";
import peachImg from "./assets/peach.jpg";
import plumImg from "./assets/plum.jpg";
import cherryImg from "./assets/cherry.jpg";
import blueberryImg from "./assets/blueberry.jpg";
import figImg from "./assets/fig.jpg";
import tamarindImg from "./assets/tamarind.jpg";
import custardAppleImg from "./assets/custard-apple.jpg";
import starFruitImg from "./assets/star-fruit.jpg";
import passionFruitImg from "./assets/passion-fruit.jpg";
import grapefruitImg from "./assets/grapefruit.jpg";
import mandarinImg from "./assets/mandarin.jpg";
import blackGrapesImg from "./assets/black-grapes.jpg";
import nazirshailRiceImg from "./assets/nazirshail-rice.jpg";
import chiniguraRiceImg from "./assets/chinigura-rice.jpg";
import maidaFlourImg from "./assets/maida-flour.jpg";
import cornFlourImg from "./assets/corn-flour.jpg";
import besanImg from "./assets/besan.jpg";
import blackRiceImg from "./assets/black-rice.jpg";
import kidneyBeansImg from "./assets/kidney-beans.jpg";
import soybeansImg from "./assets/soybeans.jpg";
import peanutsImg from "./assets/peanuts.jpg";
import barleyImg from "./assets/barley.jpg";
import quinoaImg from "./assets/quinoa.jpg";
import vermicelliImg from "./assets/vermicelli.jpg";
import sagoImg from "./assets/sago.jpg";
import whiteBeansImg from "./assets/white-beans.jpg";
import uradDalImg from "./assets/urad-dal.jpg";
import duckEggsImg from "./assets/duck-eggs.jpg";
import quailEggsImg from "./assets/quail-eggs.jpg";
import mozzarellaImg from "./assets/mozzarella.jpg";
import creamCheeseImg from "./assets/cream-cheese.jpg";
import mishtiDoiImg from "./assets/mishti-doi.jpg";
import flavoredMilkImg from "./assets/flavored-milk.jpg";
import buttermilkImg from "./assets/buttermilk.jpg";
import whippingCreamImg from "./assets/whipping-cream.jpg";
import greekYogurtImg from "./assets/greek-yogurt.jpg";
import custardImg from "./assets/custard.jpg";
import saltedButterImg from "./assets/salted-butter.jpg";
import processedCheeseImg from "./assets/processed-cheese.jpg";
import lemonadeImg from "./assets/lemonade.jpg";
import pineappleJuiceImg from "./assets/pineapple-juice.jpg";
import guavaJuiceImg from "./assets/guava-juice.jpg";
import litchiJuiceImg from "./assets/litchi-juice.jpg";
import icedTeaImg from "./assets/iced-tea.jpg";
import energyDrinkImg from "./assets/energy-drink.jpg";
import sodaWaterImg from "./assets/soda-water.jpg";
import instantCoffeeImg from "./assets/instant-coffee.jpg";
import herbalTeaImg from "./assets/herbal-tea.jpg";
import sparklingWaterImg from "./assets/sparkling-water.jpg";
import sugarcaneJuiceImg from "./assets/sugarcane-juice.jpg";
import grapeJuiceImg from "./assets/grape-juice.jpg";
import mixedFruitJuiceImg from "./assets/mixed-fruit-juice.jpg";
import coldCoffeeImg from "./assets/cold-coffee.jpg";
import duckMeatImg from "./assets/duck-meat.jpg";
import turkeyImg from "./assets/turkey.jpg";
import lambImg from "./assets/lamb.jpg";
import mincedBeefImg from "./assets/minced-beef.jpg";
import chickenBreastImg from "./assets/chicken-breast.jpg";
import chickenWingsImg from "./assets/chicken-wings.jpg";
import catlaFishImg from "./assets/catla-fish.jpg";
import tilapiaImg from "./assets/tilapia.jpg";
import pomfretImg from "./assets/pomfret.jpg";
import tunaImg from "./assets/tuna.jpg";
import squidImg from "./assets/squid.jpg";
import kingPrawnImg from "./assets/king-prawn.jpg";
import chickenNuggetsImg from "./assets/chicken-nuggets.jpg";
import meatballsImg from "./assets/meatballs.jpg";
import oliveOilImg from "./assets/olive-oil.jpg";
import coconutOilImg from "./assets/coconut-oil.jpg";
import vinegarImg from "./assets/vinegar.jpg";
import mayonnaiseImg from "./assets/mayonnaise.jpg";
import strawberryJamImg from "./assets/strawberry-jam.jpg";
import bakingPowderImg from "./assets/baking-powder.jpg";
import cuminPowderImg from "./assets/cumin-powder.jpg";
import corianderPowderImg from "./assets/coriander-powder.jpg";
import garamMasalaImg from "./assets/garam-masala.jpg";
import biryaniMasalaImg from "./assets/biryani-masala.jpg";
import blackPepperImg from "./assets/black-pepper.jpg";
import cardamomImg from "./assets/cardamom.jpg";
import cinnamonImg from "./assets/cinnamon.jpg";
import bayLeavesImg from "./assets/bay-leaves.jpg";
import mustardSeedsImg from "./assets/mustard-seeds.jpg";
import popcornImg from "./assets/popcorn.jpg";
import crackersImg from "./assets/crackers.jpg";
import cookiesImg from "./assets/cookies.jpg";
import waferImg from "./assets/wafer.jpg";
import almondsImg from "./assets/almonds.jpg";
import walnutsImg from "./assets/walnuts.jpg";
import pistachiosImg from "./assets/pistachios.jpg";
import raisinsImg from "./assets/raisins.jpg";
import cornflakesImg from "./assets/cornflakes.jpg";
import chanachurImg from "./assets/chanachur.jpg";
import redCapsicumImg from "./assets/red-capsicum.jpg";
import yellowCapsicumImg from "./assets/yellow-capsicum.jpg";
import zucchiniImg from "./assets/zucchini.jpg";
import asparagusImg from "./assets/asparagus.jpg";
import celeryImg from "./assets/celery.jpg";
import leekImg from "./assets/leek.jpg";
import kaleImg from "./assets/kale.jpg";
import lettuceImg from "./assets/lettuce.jpg";
import redCabbageImg from "./assets/red-cabbage.jpg";
import chineseCabbageImg from "./assets/chinese-cabbage.jpg";
import turnipImg from "./assets/turnip.jpg";
import taroRootImg from "./assets/taro-root.jpg";
import snakeGourdImg from "./assets/snake-gourd.jpg";
import ridgeGourdImg from "./assets/ridge-gourd.jpg";
import ashGourdImg from "./assets/ash-gourd.jpg";
import teaselGourdImg from "./assets/teasel-gourd.jpg";
import ivyGourdImg from "./assets/ivy-gourd.jpg";
import bananaFlowerImg from "./assets/banana-flower.jpg";
import waterSpinachImg from "./assets/water-spinach.jpg";
import redAmaranthImg from "./assets/red-amaranth.jpg";
import malabarSpinachImg from "./assets/malabar-spinach.jpg";
import babyCornImg from "./assets/baby-corn.jpg";
import cherryTomatoImg from "./assets/cherry-tomato.jpg";
import shallotsImg from "./assets/shallots.jpg";
import fennelImg from "./assets/fennel.jpg";
import greenAppleImg from "./assets/green-apple.jpg";
import maltaImg from "./assets/malta.jpg";
import pomeloImg from "./assets/pomelo.jpg";
import rambutanImg from "./assets/rambutan.jpg";
import longanImg from "./assets/longan.jpg";
import mangosteenImg from "./assets/mangosteen.jpg";
import sapodillaImg from "./assets/sapodilla.jpg";
import woodAppleImg from "./assets/wood-apple.jpg";
import jujubeImg from "./assets/jujube.jpg";
import hogPlumImg from "./assets/hog-plum.jpg";
import burmeseGrapeImg from "./assets/burmese-grape.jpg";
import blackberryImg from "./assets/blackberry.jpg";
import raspberryImg from "./assets/raspberry.jpg";
import apricotImg from "./assets/apricot.jpg";
import nectarineImg from "./assets/nectarine.jpg";
import persimmonImg from "./assets/persimmon.jpg";
import cantaloupeImg from "./assets/cantaloupe.jpg";
import honeydewMelonImg from "./assets/honeydew-melon.jpg";
import soursopImg from "./assets/soursop.jpg";
import oliveImg from "./assets/olive.jpg";
import roseAppleImg from "./assets/rose-apple.jpg";
import javaPlumImg from "./assets/java-plum.jpg";
import velvetAppleImg from "./assets/velvet-apple.jpg";
import breadfruitImg from "./assets/breadfruit.jpg";
import cranberryImg from "./assets/cranberry.jpg";
import jasmineRiceImg from "./assets/jasmine-rice.jpg";
import redRiceImg from "./assets/red-rice.jpg";
import kalijeeraRiceImg from "./assets/kalijeera-rice.jpg";
import parboiledRiceImg from "./assets/parboiled-rice.jpg";
import wheatGrainImg from "./assets/wheat-grain.jpg";
import riceFlourImg from "./assets/rice-flour.jpg";
import chanaDalImg from "./assets/chana-dal.jpg";
import arharDalImg from "./assets/arhar-dal.jpg";
import blackGramImg from "./assets/black-gram.jpg";
import greenMoongImg from "./assets/green-moong.jpg";
import yellowPeasImg from "./assets/yellow-peas.jpg";
import cowpeasImg from "./assets/cowpeas.jpg";
import milletImg from "./assets/millet.jpg";
import sorghumImg from "./assets/sorghum.jpg";
import buckwheatImg from "./assets/buckwheat.jpg";
import couscousImg from "./assets/couscous.jpg";
import bulgurImg from "./assets/bulgur.jpg";
import cornmealImg from "./assets/cornmeal.jpg";
import ryeFlourImg from "./assets/rye-flour.jpg";
import chiaSeedsImg from "./assets/chia-seeds.jpg";
import flaxseedImg from "./assets/flaxseed.jpg";
import sesameSeedsImg from "./assets/sesame-seeds.jpg";
import sunflowerSeedsImg from "./assets/sunflower-seeds.jpg";
import pumpkinSeedsImg from "./assets/pumpkin-seeds.jpg";
import horseGramImg from "./assets/horse-gram.jpg";
import buffaloMilkImg from "./assets/buffalo-milk.jpg";
import goatMilkImg from "./assets/goat-milk.jpg";
import almondMilkImg from "./assets/almond-milk.jpg";
import soyMilkImg from "./assets/soy-milk.jpg";
import oatMilkImg from "./assets/oat-milk.jpg";
import coconutMilkImg from "./assets/coconut-milk.jpg";
import evaporatedMilkImg from "./assets/evaporated-milk.jpg";
import skimmedMilkImg from "./assets/skimmed-milk.jpg";
import labnehImg from "./assets/labneh.jpg";
import ricottaCheeseImg from "./assets/ricotta-cheese.jpg";
import fetaCheeseImg from "./assets/feta-cheese.jpg";
import parmesanCheeseImg from "./assets/parmesan-cheese.jpg";
import cheddarCheeseImg from "./assets/cheddar-cheese.jpg";
import goudaCheeseImg from "./assets/gouda-cheese.jpg";
import sourCreamImg from "./assets/sour-cream.jpg";
import kefirImg from "./assets/kefir.jpg";
import sweetLassiImg from "./assets/sweet-lassi.jpg";
import mangoYogurtImg from "./assets/mango-yogurt.jpg";
import strawberryYogurtImg from "./assets/strawberry-yogurt.jpg";
import chocolateIceCreamImg from "./assets/chocolate-ice-cream.jpg";
import kulfiImg from "./assets/kulfi.jpg";
import rasmalaiImg from "./assets/rasmalai.jpg";
import sandeshImg from "./assets/sandesh.jpg";
import roshogollaImg from "./assets/roshogolla.jpg";
import whiteEggsImg from "./assets/white-eggs.jpg";
import tomatoJuiceImg from "./assets/tomato-juice.jpg";
import carrotJuiceImg from "./assets/carrot-juice.jpg";
import watermelonJuiceImg from "./assets/watermelon-juice.jpg";
import pomegranateJuiceImg from "./assets/pomegranate-juice.jpg";
import cranberryJuiceImg from "./assets/cranberry-juice.jpg";
import beetrootJuiceImg from "./assets/beetroot-juice.jpg";
import aloeVeraJuiceImg from "./assets/aloe-vera-juice.jpg";
import virginMojitoImg from "./assets/virgin-mojito.jpg";
import roseSherbetImg from "./assets/rose-sherbet.jpg";
import borhaniImg from "./assets/borhani.jpg";
import faloodaImg from "./assets/falooda.jpg";
import gingerTeaImg from "./assets/ginger-tea.jpg";
import masalaTeaImg from "./assets/masala-tea.jpg";
import chamomileTeaImg from "./assets/chamomile-tea.jpg";
import peppermintTeaImg from "./assets/peppermint-tea.jpg";
import jasmineTeaImg from "./assets/jasmine-tea.jpg";
import oolongTeaImg from "./assets/oolong-tea.jpg";
import matchaImg from "./assets/matcha.jpg";
import hotChocolateImg from "./assets/hot-chocolate.jpg";
import cappuccinoImg from "./assets/cappuccino.jpg";
import espressoImg from "./assets/espresso.jpg";
import mangoSmoothieImg from "./assets/mango-smoothie.jpg";
import strawberrySmoothieImg from "./assets/strawberry-smoothie.jpg";
import bananaSmoothieImg from "./assets/banana-smoothie.jpg";
import avocadoSmoothieImg from "./assets/avocado-smoothie.jpg";
import beefLiverImg from "./assets/beef-liver.jpg";
import beefRibsImg from "./assets/beef-ribs.jpg";
import beefSteakImg from "./assets/beef-steak.jpg";
import goatMeatImg from "./assets/goat-meat.jpg";
import buffaloMeatImg from "./assets/buffalo-meat.jpg";
import chickenThighImg from "./assets/chicken-thigh.jpg";
import chickenLiverImg from "./assets/chicken-liver.jpg";
import chickenSausageImg from "./assets/chicken-sausage.jpg";
import quailImg from "./assets/quail.jpg";
import pangasFishImg from "./assets/pangas-fish.jpg";
import boalFishImg from "./assets/boal-fish.jpg";
import ayreFishImg from "./assets/ayre-fish.jpg";
import shingFishImg from "./assets/shing-fish.jpg";
import magurFishImg from "./assets/magur-fish.jpg";
import koiFishImg from "./assets/koi-fish.jpg";
import pabdaFishImg from "./assets/pabda-fish.jpg";
import tangraFishImg from "./assets/tangra-fish.jpg";
import rupchandaFishImg from "./assets/rupchanda-fish.jpg";
import loittaFishImg from "./assets/loitta-fish.jpg";
import sardineImg from "./assets/sardine.jpg";
import mackerelImg from "./assets/mackerel.jpg";
import octopusImg from "./assets/octopus.jpg";
import oysterImg from "./assets/oyster.jpg";
import lobsterImg from "./assets/lobster.jpg";
import scallopsImg from "./assets/scallops.jpg";
import soybeanOilImg from "./assets/soybean-oil.jpg";
import riceBranOilImg from "./assets/rice-bran-oil.jpg";
import canolaOilImg from "./assets/canola-oil.jpg";
import sesameOilImg from "./assets/sesame-oil.jpg";
import tomatoPasteImg from "./assets/tomato-paste.jpg";
import chiliSauceImg from "./assets/chili-sauce.jpg";
import hotSauceImg from "./assets/hot-sauce.jpg";
import bbqSauceImg from "./assets/bbq-sauce.jpg";
import mustardSauceImg from "./assets/mustard-sauce.jpg";
import pastaSauceImg from "./assets/pasta-sauce.jpg";
import dateMolassesImg from "./assets/date-molasses.jpg";
import brownSugarImg from "./assets/brown-sugar.jpg";
import pinkSaltImg from "./assets/pink-salt.jpg";
import chiliFlakesImg from "./assets/chili-flakes.jpg";
import oreganoImg from "./assets/oregano.jpg";
import paprikaImg from "./assets/paprika.jpg";
import nutmegImg from "./assets/nutmeg.jpg";
import clovesImg from "./assets/cloves.jpg";
import starAniseImg from "./assets/star-anise.jpg";
import fenugreekSeedsImg from "./assets/fenugreek-seeds.jpg";
import nigellaSeedsImg from "./assets/nigella-seeds.jpg";
import fennelSeedsImg from "./assets/fennel-seeds.jpg";
import poppySeedsImg from "./assets/poppy-seeds.jpg";
import chatMasalaImg from "./assets/chat-masala.jpg";
import panchPhoronImg from "./assets/panch-phoron.jpg";
import nachosImg from "./assets/nachos.jpg";
import bananaChipsImg from "./assets/banana-chips.jpg";
import roastedPeanutsImg from "./assets/roasted-peanuts.jpg";
import mixedNutsImg from "./assets/mixed-nuts.jpg";
import trailMixImg from "./assets/trail-mix.jpg";
import granolaImg from "./assets/granola.jpg";
import muesliImg from "./assets/muesli.jpg";
import pastaImg from "./assets/pasta.jpg";
import spaghettiImg from "./assets/spaghetti.jpg";
import macaroniImg from "./assets/macaroni.jpg";
import hakkaNoodlesImg from "./assets/hakka-noodles.jpg";
import riceNoodlesImg from "./assets/rice-noodles.jpg";
import chickenSoupMixImg from "./assets/chicken-soup-mix.jpg";
import tomatoSoupMixImg from "./assets/tomato-soup-mix.jpg";
import frozenParathaImg from "./assets/frozen-paratha.jpg";
import frozenSamosaImg from "./assets/frozen-samosa.jpg";
import frozenSpringRollImg from "./assets/frozen-spring-roll.jpg";
import frozenMomosImg from "./assets/frozen-momos.jpg";
import whiteBreadImg from "./assets/white-bread.jpg";
import brownBreadImg from "./assets/brown-bread.jpg";
import burgerBunImg from "./assets/burger-bun.jpg";
import chocolateCakeImg from "./assets/chocolate-cake.jpg";
import donutImg from "./assets/donut.jpg";
import croissantImg from "./assets/croissant.jpg";
import driedMangoImg from "./assets/dried-mango.jpg";

/* Form field limits — the same limits the Daliya store actions enforce
   (name 2-80, phone 6-20, address max 300,
   city 2-60, quantity 0-99), applied to the inputs directly. */
const FIELDS = {
  setCartItem: { qty: { type: "number", min: 0, max: 99, step: 1, required: true } },
  placeOrder: {
    name: { type: "text", minLength: 2, maxLength: 80, required: true },
    phone: { type: "text", minLength: 6, maxLength: 20, required: true },
    address: { type: "text", minLength: 8, maxLength: 300, required: true },
    city: { type: "text", minLength: 2, maxLength: 60, required: true },
  },
  updateProfile: {
    name: { type: "text", minLength: 2, maxLength: 80, required: true },
    phone: { type: "text", minLength: 6, maxLength: 20, required: true },
    address: { type: "text", maxLength: 300 },
  },
} as const;

const IMAGES: Record<string, string> = {
  capsicum: capsicumImg, topokki: topokkiImg, banana: bananaImg, avocado: avocadoImg,
  rice: riceImg, milk: milkImg, lemon: lemonImg, tea: teaImg, chips: chipsImg,
  beef: beefImg, honey: honeyImg, oil: oilImg, chicken: chickenImg,
  broccoli: broccoliImg, eggs: eggsImg, tomato: tomatoImg,
  potato: potatoImg, onion: onionImg, carrot: carrotImg, cucumber: cucumberImg,
  apple: appleImg, orange: orangeImg, mango: mangoImg, grapes: grapesImg,
  "miniket-rice": miniketRiceImg, lentils: lentilsImg, cheese: cheeseImg,
  yogurt: yogurtImg, butter: butterImg, "orange-juice": orangeJuiceImg,
  coffee: coffeeImg, hilsa: hilsaImg, shrimp: shrimpImg, sugar: sugarImg,
  turmeric: turmericImg, noodles: noodlesImg,
  cauliflower: cauliflowerImg, cabbage: cabbageImg, eggplant: eggplantImg, pumpkin: pumpkinImg, "green-chili": greenChiliImg, garlic: garlicImg, ginger: gingerImg, spinach: spinachImg, pineapple: pineappleImg, watermelon: watermelonImg, papaya: papayaImg, strawberry: strawberryImg, kiwi: kiwiImg, pear: pearImg, guava: guavaImg, coconut: coconutImg, "atta-flour": attaFlourImg, "brown-rice": brownRiceImg, oats: oatsImg, chickpeas: chickpeasImg, "moong-dal": moongDalImg, semolina: semolinaImg, paneer: paneerImg, cream: creamImg, "condensed-milk": condensedMilkImg, "milk-powder": milkPowderImg, "ice-cream": iceCreamImg, ghee: gheeImg, "mango-juice": mangoJuiceImg, cola: colaImg, "mineral-water": mineralWaterImg, "coconut-water": coconutWaterImg, "apple-juice": appleJuiceImg, "black-tea": blackTeaImg, mutton: muttonImg, "whole-chicken": wholeChickenImg, "rohu-fish": rohuFishImg, crab: crabImg, sausage: sausageImg, salmon: salmonImg, salt: saltImg, "chili-powder": chiliPowderImg, "mustard-oil": mustardOilImg, "soy-sauce": soySauceImg, ketchup: ketchupImg, "peanut-butter": peanutButterImg, biscuits: biscuitsImg, chocolate: chocolateImg, cashew: cashewImg, dates: datesImg,
  "sweet-potato": sweetPotatoImg, beetroot: beetrootImg, radish: radishImg, "bitter-gourd": bitterGourdImg, "bottle-gourd": bottleGourdImg, okra: okraImg, "long-beans": longBeansImg, "green-beans": greenBeansImg, "green-peas": greenPeasImg, mushroom: mushroomImg, "sweet-corn": sweetCornImg, "red-chili": redChiliImg, "spring-onion": springOnionImg, "coriander-leaves": corianderLeavesImg, "mint-leaves": mintLeavesImg, "pointed-gourd": pointedGourdImg, drumstick: drumstickImg, "raw-banana": rawBananaImg, "dragon-fruit": dragonFruitImg, lychee: lycheeImg, jackfruit: jackfruitImg, pomegranate: pomegranateImg, peach: peachImg, plum: plumImg, cherry: cherryImg, blueberry: blueberryImg, fig: figImg, tamarind: tamarindImg, "custard-apple": custardAppleImg, "star-fruit": starFruitImg, "passion-fruit": passionFruitImg, grapefruit: grapefruitImg, mandarin: mandarinImg, "black-grapes": blackGrapesImg, "nazirshail-rice": nazirshailRiceImg, "chinigura-rice": chiniguraRiceImg, "maida-flour": maidaFlourImg, "corn-flour": cornFlourImg, besan: besanImg, "black-rice": blackRiceImg, "kidney-beans": kidneyBeansImg, soybeans: soybeansImg, peanuts: peanutsImg, barley: barleyImg, quinoa: quinoaImg, vermicelli: vermicelliImg, sago: sagoImg, "white-beans": whiteBeansImg, "urad-dal": uradDalImg, "duck-eggs": duckEggsImg, "quail-eggs": quailEggsImg, mozzarella: mozzarellaImg, "cream-cheese": creamCheeseImg, "mishti-doi": mishtiDoiImg, "flavored-milk": flavoredMilkImg, buttermilk: buttermilkImg, "whipping-cream": whippingCreamImg, "greek-yogurt": greekYogurtImg, custard: custardImg, "salted-butter": saltedButterImg, "processed-cheese": processedCheeseImg, lemonade: lemonadeImg, "pineapple-juice": pineappleJuiceImg, "guava-juice": guavaJuiceImg, "litchi-juice": litchiJuiceImg, "iced-tea": icedTeaImg, "energy-drink": energyDrinkImg, "soda-water": sodaWaterImg, "instant-coffee": instantCoffeeImg, "herbal-tea": herbalTeaImg, "sparkling-water": sparklingWaterImg, "sugarcane-juice": sugarcaneJuiceImg, "grape-juice": grapeJuiceImg, "mixed-fruit-juice": mixedFruitJuiceImg, "cold-coffee": coldCoffeeImg, "duck-meat": duckMeatImg, turkey: turkeyImg, lamb: lambImg, "minced-beef": mincedBeefImg, "chicken-breast": chickenBreastImg, "chicken-wings": chickenWingsImg, "catla-fish": catlaFishImg, tilapia: tilapiaImg, pomfret: pomfretImg, tuna: tunaImg, squid: squidImg, "king-prawn": kingPrawnImg, "chicken-nuggets": chickenNuggetsImg, meatballs: meatballsImg, "olive-oil": oliveOilImg, "coconut-oil": coconutOilImg, vinegar: vinegarImg, mayonnaise: mayonnaiseImg, "strawberry-jam": strawberryJamImg, "baking-powder": bakingPowderImg, "cumin-powder": cuminPowderImg, "coriander-powder": corianderPowderImg, "garam-masala": garamMasalaImg, "biryani-masala": biryaniMasalaImg, "black-pepper": blackPepperImg, cardamom: cardamomImg, cinnamon: cinnamonImg, "bay-leaves": bayLeavesImg, "mustard-seeds": mustardSeedsImg, popcorn: popcornImg, crackers: crackersImg, cookies: cookiesImg, wafer: waferImg, almonds: almondsImg, walnuts: walnutsImg, pistachios: pistachiosImg, raisins: raisinsImg, cornflakes: cornflakesImg, chanachur: chanachurImg,
  "red-capsicum": redCapsicumImg, "yellow-capsicum": yellowCapsicumImg, "zucchini": zucchiniImg, "asparagus": asparagusImg,
  "celery": celeryImg, "leek": leekImg, "kale": kaleImg, "lettuce": lettuceImg,
  "red-cabbage": redCabbageImg, "chinese-cabbage": chineseCabbageImg, "turnip": turnipImg, "taro-root": taroRootImg,
  "snake-gourd": snakeGourdImg, "ridge-gourd": ridgeGourdImg, "ash-gourd": ashGourdImg, "teasel-gourd": teaselGourdImg,
  "ivy-gourd": ivyGourdImg, "banana-flower": bananaFlowerImg, "water-spinach": waterSpinachImg, "red-amaranth": redAmaranthImg,
  "malabar-spinach": malabarSpinachImg, "baby-corn": babyCornImg, "cherry-tomato": cherryTomatoImg, "shallots": shallotsImg,
  "fennel": fennelImg, "green-apple": greenAppleImg, "malta": maltaImg, "pomelo": pomeloImg,
  "rambutan": rambutanImg, "longan": longanImg, "mangosteen": mangosteenImg, "sapodilla": sapodillaImg,
  "wood-apple": woodAppleImg, "jujube": jujubeImg, "hog-plum": hogPlumImg, "burmese-grape": burmeseGrapeImg,
  "blackberry": blackberryImg, "raspberry": raspberryImg, "apricot": apricotImg, "nectarine": nectarineImg,
  "persimmon": persimmonImg, "cantaloupe": cantaloupeImg, "honeydew-melon": honeydewMelonImg, "soursop": soursopImg,
  "olive": oliveImg, "rose-apple": roseAppleImg, "java-plum": javaPlumImg, "velvet-apple": velvetAppleImg,
  "breadfruit": breadfruitImg, "cranberry": cranberryImg, "jasmine-rice": jasmineRiceImg, "red-rice": redRiceImg,
  "kalijeera-rice": kalijeeraRiceImg, "parboiled-rice": parboiledRiceImg, "wheat-grain": wheatGrainImg, "rice-flour": riceFlourImg,
  "chana-dal": chanaDalImg, "arhar-dal": arharDalImg, "black-gram": blackGramImg, "green-moong": greenMoongImg,
  "yellow-peas": yellowPeasImg, "cowpeas": cowpeasImg, "millet": milletImg, "sorghum": sorghumImg,
  "buckwheat": buckwheatImg, "couscous": couscousImg, "bulgur": bulgurImg, "cornmeal": cornmealImg,
  "rye-flour": ryeFlourImg, "chia-seeds": chiaSeedsImg, "flaxseed": flaxseedImg, "sesame-seeds": sesameSeedsImg,
  "sunflower-seeds": sunflowerSeedsImg, "pumpkin-seeds": pumpkinSeedsImg, "horse-gram": horseGramImg, "buffalo-milk": buffaloMilkImg,
  "goat-milk": goatMilkImg, "almond-milk": almondMilkImg, "soy-milk": soyMilkImg, "oat-milk": oatMilkImg,
  "coconut-milk": coconutMilkImg, "evaporated-milk": evaporatedMilkImg, "skimmed-milk": skimmedMilkImg, "labneh": labnehImg,
  "ricotta-cheese": ricottaCheeseImg, "feta-cheese": fetaCheeseImg, "parmesan-cheese": parmesanCheeseImg, "cheddar-cheese": cheddarCheeseImg,
  "gouda-cheese": goudaCheeseImg, "sour-cream": sourCreamImg, "kefir": kefirImg, "sweet-lassi": sweetLassiImg,
  "mango-yogurt": mangoYogurtImg, "strawberry-yogurt": strawberryYogurtImg, "chocolate-ice-cream": chocolateIceCreamImg, "kulfi": kulfiImg,
  "rasmalai": rasmalaiImg, "sandesh": sandeshImg, "roshogolla": roshogollaImg, "white-eggs": whiteEggsImg,
  "tomato-juice": tomatoJuiceImg, "carrot-juice": carrotJuiceImg, "watermelon-juice": watermelonJuiceImg, "pomegranate-juice": pomegranateJuiceImg,
  "cranberry-juice": cranberryJuiceImg, "beetroot-juice": beetrootJuiceImg, "aloe-vera-juice": aloeVeraJuiceImg, "virgin-mojito": virginMojitoImg,
  "rose-sherbet": roseSherbetImg, "borhani": borhaniImg, "falooda": faloodaImg, "ginger-tea": gingerTeaImg,
  "masala-tea": masalaTeaImg, "chamomile-tea": chamomileTeaImg, "peppermint-tea": peppermintTeaImg, "jasmine-tea": jasmineTeaImg,
  "oolong-tea": oolongTeaImg, "matcha": matchaImg, "hot-chocolate": hotChocolateImg, "cappuccino": cappuccinoImg,
  "espresso": espressoImg, "mango-smoothie": mangoSmoothieImg, "strawberry-smoothie": strawberrySmoothieImg, "banana-smoothie": bananaSmoothieImg,
  "avocado-smoothie": avocadoSmoothieImg, "beef-liver": beefLiverImg, "beef-ribs": beefRibsImg, "beef-steak": beefSteakImg,
  "goat-meat": goatMeatImg, "buffalo-meat": buffaloMeatImg, "chicken-thigh": chickenThighImg, "chicken-liver": chickenLiverImg,
  "chicken-sausage": chickenSausageImg, "quail": quailImg, "pangas-fish": pangasFishImg, "boal-fish": boalFishImg,
  "ayre-fish": ayreFishImg, "shing-fish": shingFishImg, "magur-fish": magurFishImg, "koi-fish": koiFishImg,
  "pabda-fish": pabdaFishImg, "tangra-fish": tangraFishImg, "rupchanda-fish": rupchandaFishImg, "loitta-fish": loittaFishImg,
  "sardine": sardineImg, "mackerel": mackerelImg, "octopus": octopusImg, "oyster": oysterImg,
  "lobster": lobsterImg, "scallops": scallopsImg, "soybean-oil": soybeanOilImg, "rice-bran-oil": riceBranOilImg,
  "canola-oil": canolaOilImg, "sesame-oil": sesameOilImg, "tomato-paste": tomatoPasteImg, "chili-sauce": chiliSauceImg,
  "hot-sauce": hotSauceImg, "bbq-sauce": bbqSauceImg, "mustard-sauce": mustardSauceImg, "pasta-sauce": pastaSauceImg,
  "date-molasses": dateMolassesImg, "brown-sugar": brownSugarImg, "pink-salt": pinkSaltImg, "chili-flakes": chiliFlakesImg,
  "oregano": oreganoImg, "paprika": paprikaImg, "nutmeg": nutmegImg, "cloves": clovesImg,
  "star-anise": starAniseImg, "fenugreek-seeds": fenugreekSeedsImg, "nigella-seeds": nigellaSeedsImg, "fennel-seeds": fennelSeedsImg,
  "poppy-seeds": poppySeedsImg, "chat-masala": chatMasalaImg, "panch-phoron": panchPhoronImg, "nachos": nachosImg,
  "banana-chips": bananaChipsImg, "roasted-peanuts": roastedPeanutsImg, "mixed-nuts": mixedNutsImg, "trail-mix": trailMixImg,
  "granola": granolaImg, "muesli": muesliImg, "pasta": pastaImg, "spaghetti": spaghettiImg,
  "macaroni": macaroniImg, "hakka-noodles": hakkaNoodlesImg, "rice-noodles": riceNoodlesImg, "chicken-soup-mix": chickenSoupMixImg,
  "tomato-soup-mix": tomatoSoupMixImg, "frozen-paratha": frozenParathaImg, "frozen-samosa": frozenSamosaImg, "frozen-spring-roll": frozenSpringRollImg,
  "frozen-momos": frozenMomosImg, "white-bread": whiteBreadImg, "brown-bread": brownBreadImg, "burger-bun": burgerBunImg,
  "chocolate-cake": chocolateCakeImg, "donut": donutImg, "croissant": croissantImg, "dried-mango": driedMangoImg,
};

const PRODUCT_COLORS: Record<string, string> = {
  capsicum: "Green", topokki: "Red", banana: "Yellow", avocado: "Green", rice: "Yellow",
  milk: "White", lemon: "Yellow", tea: "Green", chips: "Blue", beef: "Red",
  honey: "Brown", oil: "Yellow", chicken: "White", broccoli: "Green", eggs: "Brown", tomato: "Red",
  potato: "Brown", onion: "Red", carrot: "Yellow", cucumber: "Green", apple: "Red",
  orange: "Yellow", mango: "Yellow", grapes: "Blue", "miniket-rice": "White",
  lentils: "Red", cheese: "Yellow", yogurt: "White", butter: "Yellow",
  "orange-juice": "Yellow", coffee: "Brown", hilsa: "White", shrimp: "Red",
  sugar: "White", turmeric: "Yellow", noodles: "Red",
  cauliflower: "White", cabbage: "Green", eggplant: "Blue", pumpkin: "Yellow", "green-chili": "Green", garlic: "White", ginger: "Brown", spinach: "Green", pineapple: "Yellow", watermelon: "Green", papaya: "Yellow", strawberry: "Red", kiwi: "Green", pear: "Green", guava: "Green", coconut: "Brown", "atta-flour": "Brown", "brown-rice": "Brown", oats: "White", chickpeas: "Brown", "moong-dal": "Yellow", semolina: "White", paneer: "White", cream: "White", "condensed-milk": "White", "milk-powder": "White", "ice-cream": "White", ghee: "Yellow", "mango-juice": "Yellow", cola: "Brown", "mineral-water": "White", "coconut-water": "White", "apple-juice": "Yellow", "black-tea": "Brown", mutton: "Red", "whole-chicken": "White", "rohu-fish": "White", crab: "Red", sausage: "Red", salmon: "Red", salt: "White", "chili-powder": "Red", "mustard-oil": "Yellow", "soy-sauce": "Brown", ketchup: "Red", "peanut-butter": "Brown", biscuits: "Brown", chocolate: "Brown", cashew: "White", dates: "Brown",
  "sweet-potato": "Brown", beetroot: "Red", radish: "White", "bitter-gourd": "Green", "bottle-gourd": "Green", okra: "Green", "long-beans": "Green", "green-beans": "Green", "green-peas": "Green", mushroom: "White", "sweet-corn": "Yellow", "red-chili": "Red", "spring-onion": "Green", "coriander-leaves": "Green", "mint-leaves": "Green", "pointed-gourd": "Green", drumstick: "Green", "raw-banana": "Green", "dragon-fruit": "Red", lychee: "Red", jackfruit: "Yellow", pomegranate: "Red", peach: "Yellow", plum: "Red", cherry: "Red", blueberry: "Blue", fig: "Brown", tamarind: "Brown", "custard-apple": "Green", "star-fruit": "Yellow", "passion-fruit": "Blue", grapefruit: "Yellow", mandarin: "Yellow", "black-grapes": "Blue", "nazirshail-rice": "White", "chinigura-rice": "White", "maida-flour": "White", "corn-flour": "Yellow", besan: "Yellow", "black-rice": "Brown", "kidney-beans": "Red", soybeans: "Yellow", peanuts: "Brown", barley: "Brown", quinoa: "White", vermicelli: "Yellow", sago: "White", "white-beans": "White", "urad-dal": "White", "duck-eggs": "White", "quail-eggs": "Brown", mozzarella: "White", "cream-cheese": "White", "mishti-doi": "Brown", "flavored-milk": "Brown", buttermilk: "White", "whipping-cream": "White", "greek-yogurt": "White", custard: "Yellow", "salted-butter": "Yellow", "processed-cheese": "Yellow", lemonade: "Yellow", "pineapple-juice": "Yellow", "guava-juice": "Green", "litchi-juice": "White", "iced-tea": "Brown", "energy-drink": "Blue", "soda-water": "White", "instant-coffee": "Brown", "herbal-tea": "Green", "sparkling-water": "White", "sugarcane-juice": "Green", "grape-juice": "Blue", "mixed-fruit-juice": "Yellow", "cold-coffee": "Brown", "duck-meat": "Brown", turkey: "White", lamb: "Red", "minced-beef": "Red", "chicken-breast": "White", "chicken-wings": "White", "catla-fish": "White", tilapia: "White", pomfret: "White", tuna: "Red", squid: "White", "king-prawn": "Red", "chicken-nuggets": "Yellow", meatballs: "Brown", "olive-oil": "Green", "coconut-oil": "White", vinegar: "White", mayonnaise: "White", "strawberry-jam": "Red", "baking-powder": "White", "cumin-powder": "Brown", "coriander-powder": "Brown", "garam-masala": "Brown", "biryani-masala": "Brown", "black-pepper": "Brown", cardamom: "Green", cinnamon: "Brown", "bay-leaves": "Green", "mustard-seeds": "Brown", popcorn: "Yellow", crackers: "Brown", cookies: "Brown", wafer: "Brown", almonds: "Brown", walnuts: "Brown", pistachios: "Green", raisins: "Brown", cornflakes: "Yellow", chanachur: "Yellow",
  "red-capsicum": "Red", "yellow-capsicum": "Yellow", "zucchini": "Green", "asparagus": "Green",
  "celery": "Green", "leek": "Green", "kale": "Green", "lettuce": "Green",
  "red-cabbage": "Blue", "chinese-cabbage": "Green", "turnip": "White", "taro-root": "Brown",
  "snake-gourd": "Green", "ridge-gourd": "Green", "ash-gourd": "Green", "teasel-gourd": "Green",
  "ivy-gourd": "Green", "banana-flower": "Brown", "water-spinach": "Green", "red-amaranth": "Red",
  "malabar-spinach": "Green", "baby-corn": "Yellow", "cherry-tomato": "Red", "shallots": "Brown",
  "fennel": "Green", "green-apple": "Green", "malta": "Yellow", "pomelo": "Green",
  "rambutan": "Red", "longan": "Brown", "mangosteen": "Blue", "sapodilla": "Brown",
  "wood-apple": "Brown", "jujube": "Green", "hog-plum": "Green", "burmese-grape": "Yellow",
  "blackberry": "Blue", "raspberry": "Red", "apricot": "Yellow", "nectarine": "Red",
  "persimmon": "Yellow", "cantaloupe": "Yellow", "honeydew-melon": "Green", "soursop": "Green",
  "olive": "Green", "rose-apple": "White", "java-plum": "Blue", "velvet-apple": "Red",
  "breadfruit": "Green", "cranberry": "Red", "jasmine-rice": "White", "red-rice": "Red",
  "kalijeera-rice": "White", "parboiled-rice": "Yellow", "wheat-grain": "Brown", "rice-flour": "White",
  "chana-dal": "Yellow", "arhar-dal": "Yellow", "black-gram": "Brown", "green-moong": "Green",
  "yellow-peas": "Yellow", "cowpeas": "White", "millet": "Yellow", "sorghum": "Brown",
  "buckwheat": "Brown", "couscous": "Yellow", "bulgur": "Brown", "cornmeal": "Yellow",
  "rye-flour": "Brown", "chia-seeds": "Brown", "flaxseed": "Brown", "sesame-seeds": "White",
  "sunflower-seeds": "Brown", "pumpkin-seeds": "Green", "horse-gram": "Brown", "buffalo-milk": "White",
  "goat-milk": "White", "almond-milk": "White", "soy-milk": "White", "oat-milk": "White",
  "coconut-milk": "White", "evaporated-milk": "White", "skimmed-milk": "White", "labneh": "White",
  "ricotta-cheese": "White", "feta-cheese": "White", "parmesan-cheese": "Yellow", "cheddar-cheese": "Yellow",
  "gouda-cheese": "Yellow", "sour-cream": "White", "kefir": "White", "sweet-lassi": "White",
  "mango-yogurt": "Yellow", "strawberry-yogurt": "Red", "chocolate-ice-cream": "Brown", "kulfi": "White",
  "rasmalai": "White", "sandesh": "White", "roshogolla": "White", "white-eggs": "White",
  "tomato-juice": "Red", "carrot-juice": "Yellow", "watermelon-juice": "Red", "pomegranate-juice": "Red",
  "cranberry-juice": "Red", "beetroot-juice": "Red", "aloe-vera-juice": "Green", "virgin-mojito": "Green",
  "rose-sherbet": "Red", "borhani": "White", "falooda": "Red", "ginger-tea": "Brown",
  "masala-tea": "Brown", "chamomile-tea": "Yellow", "peppermint-tea": "Green", "jasmine-tea": "Green",
  "oolong-tea": "Brown", "matcha": "Green", "hot-chocolate": "Brown", "cappuccino": "Brown",
  "espresso": "Brown", "mango-smoothie": "Yellow", "strawberry-smoothie": "Red", "banana-smoothie": "Yellow",
  "avocado-smoothie": "Green", "beef-liver": "Red", "beef-ribs": "Red", "beef-steak": "Red",
  "goat-meat": "Red", "buffalo-meat": "Red", "chicken-thigh": "White", "chicken-liver": "Red",
  "chicken-sausage": "Brown", "quail": "Brown", "pangas-fish": "White", "boal-fish": "White",
  "ayre-fish": "White", "shing-fish": "Brown", "magur-fish": "Brown", "koi-fish": "Green",
  "pabda-fish": "White", "tangra-fish": "Brown", "rupchanda-fish": "White", "loitta-fish": "White",
  "sardine": "White", "mackerel": "Blue", "octopus": "Red", "oyster": "White",
  "lobster": "Red", "scallops": "White", "soybean-oil": "Yellow", "rice-bran-oil": "Yellow",
  "canola-oil": "Yellow", "sesame-oil": "Brown", "tomato-paste": "Red", "chili-sauce": "Red",
  "hot-sauce": "Red", "bbq-sauce": "Brown", "mustard-sauce": "Yellow", "pasta-sauce": "Red",
  "date-molasses": "Brown", "brown-sugar": "Brown", "pink-salt": "Red", "chili-flakes": "Red",
  "oregano": "Green", "paprika": "Red", "nutmeg": "Brown", "cloves": "Brown",
  "star-anise": "Brown", "fenugreek-seeds": "Yellow", "nigella-seeds": "Brown", "fennel-seeds": "Green",
  "poppy-seeds": "White", "chat-masala": "Brown", "panch-phoron": "Brown", "nachos": "Yellow",
  "banana-chips": "Yellow", "roasted-peanuts": "Brown", "mixed-nuts": "Brown", "trail-mix": "Brown",
  "granola": "Brown", "muesli": "Brown", "pasta": "Yellow", "spaghetti": "Yellow",
  "macaroni": "Yellow", "hakka-noodles": "Yellow", "rice-noodles": "White", "chicken-soup-mix": "Yellow",
  "tomato-soup-mix": "Red", "frozen-paratha": "White", "frozen-samosa": "Yellow", "frozen-spring-roll": "Yellow",
  "frozen-momos": "White", "white-bread": "White", "brown-bread": "Brown", "burger-bun": "Yellow",
  "chocolate-cake": "Brown", "donut": "Brown", "croissant": "Yellow", "dried-mango": "Yellow",
};
const COLOR_OPTIONS = ["Green", "Red", "Yellow", "White", "Brown", "Blue"];
const FREE_DELIVERY = 2000;
const DELIVERY_FEE = 60;

export type Product = ApiResponse<typeof api, "listProducts">["products"][number];
type CartLine = ApiResponse<typeof api, "getCart">["lines"][number];
type Order = ApiResponse<typeof api, "listOrders">["orders"][number];
type User = NonNullable<ApiResponse<typeof api, "getSession">["user"]>;

type View =
  | { name: "home" }
  | { name: "category"; category: string }
  | { name: "offers" }
  | { name: "searchResults"; query: string }
  | { name: "product"; slug: string }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "login" }
  | { name: "register" }
  | { name: "account" }
  | { name: "orders" }
  | { name: "orderDetail"; id: number; justPlaced?: boolean }
  | { name: "wishlist" }
  | { name: "info"; page: "help" | "delivery" | "about" };

let CURRENT_LANG: Lang = "en";
const taka = (n: number) => takaLang(n, CURRENT_LANG);

interface Store {
  products: Product[];
  user: User | null;
  token: string;
  guestKey: string;
  cartLines: CartLine[];
  cartCount: number;
  cartQty: (productId: number) => number;
  setQty: (product: Product, qty: number) => void;
  wishlistIds: number[];
  toggleWish: (product: Product) => void;
  view: View;
  navigate: (view: View) => void;
  mobileSearchOpen: boolean;
  setMobileSearchOpen: (open: boolean) => void;
  openMobileSearch: () => void;
  toast: string;
  showToast: (msg: string) => void;
  setToken: (token: string) => void;
  flyToCart: (source: HTMLElement | null) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (text: string) => string;
  pn: (name: string) => string;
  openAuth: (mode: "login" | "register") => void;
}

/* Fly-to-cart (owner, 2026-12-13): clicking Add To Cart clones the
   product card, shrinks the clone and flies it in a smooth arc up into
   the header cart icon, where it disappears and the cart gives a small
   bounce. Pure overlay — no layout shift; skipped entirely when the
   visitor prefers reduced motion. */
function flyToCart(source: HTMLElement | null) {
  if (!source || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!target) return;
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (from.width === 0 || to.width === 0) return;

  const clone = source.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");
  clone.setAttribute("aria-hidden", "true");
  clone.classList.remove("fade-up", "group");
  Object.assign(clone.style, {
    position: "fixed",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: "0",
    zIndex: "9999",
    pointerEvents: "none",
    overflow: "hidden",
    borderRadius: "8px",
    boxShadow: "0 18px 44px rgba(6,46,32,0.28)",
    transformOrigin: "center center",
    willChange: "transform, opacity",
  });
  document.body.appendChild(clone);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const arcLift = Math.min(120, Math.max(48, Math.abs(dx) * 0.22));
  const animation = clone.animate(
    [
      { transform: "translate(0px, 0px) scale(1) rotate(0deg)", opacity: 1, offset: 0 },
      {
        transform: `translate(${dx * 0.08}px, ${dy * 0.08 - 14}px) scale(0.94) rotate(-1.5deg)`,
        opacity: 1,
        offset: 0.16,
      },
      {
        transform: `translate(${dx * 0.52}px, ${dy * 0.62 - arcLift}px) scale(0.42) rotate(3deg)`,
        opacity: 0.96,
        offset: 0.58,
      },
      {
        transform: `translate(${dx * 0.88}px, ${dy * 0.92 - arcLift * 0.28}px) scale(0.14) rotate(0deg)`,
        opacity: 0.75,
        offset: 0.86,
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.03) rotate(0deg)`,
        opacity: 0,
        offset: 1,
      },
    ],
    { duration: 880, easing: "cubic-bezier(0.22, 0.9, 0.32, 1)", fill: "forwards" },
  );
  const finish = () => {
    clone.remove();
    target.classList.remove("cart-bounce");
    // Restart the bounce even on rapid repeat clicks.
    void target.offsetWidth;
    target.classList.add("cart-bounce");
    window.setTimeout(() => target.classList.remove("cart-bounce"), 520);
  };
  animation.onfinish = finish;
  animation.oncancel = () => clone.remove();
}

/* Super-fast feel (owner, 2026-12-13): product photos the visitor is
   about to see — the next Load More batch, the rest of a category
   page — are fetched and decoded quietly in idle time, at low
   priority, so clicking Load More or opening a page shows full cards
   instantly instead of waiting on images. Each URL preloads once. */
const preloadedImageUrls = new Set<string>();
function preloadImageUrls(urls: (string | undefined)[]) {
  for (const url of urls) {
    if (!url || preloadedImageUrls.has(url)) continue;
    preloadedImageUrls.add(url);
    const img = new Image();
    img.decoding = "async";
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
    img.src = url;
    img.decode().catch(() => {
      /* a failed preload just means the real <img> loads it normally */
    });
  }
}

const StoreCtx = createContext<Store | null>(null);
function useStore(): Store {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("store missing");
  return ctx;
}

function getGuestKey(): string {
  let key = localStorage.getItem("daliya-guest");
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem("daliya-guest", key);
  }
  return key;
}

/* Instant repeat visits: the last catalog we saw is kept on the device
   and shown immediately on the next open — no loading wait at all —
   while a fresh copy is fetched quietly in the background and swapped
   in when it arrives. */
const PRODUCTS_CACHE_KEY = "daliya-products-cache-v4";

function readProductsCache(): { products: Product[] } | undefined {
  try {
    const raw = localStorage.getItem(PRODUCTS_CACHE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { products?: unknown };
    if (!Array.isArray(parsed.products) || parsed.products.length === 0) return undefined;
    const products = parsed.products as Product[];
    if (!products.every((p) => p && typeof p.id === "number" && typeof p.name === "string")) {
      return undefined;
    }
    return { products };
  } catch {
    return undefined;
  }
}

export function App() {
  const queryClient = useQueryClient();
  const [view, setView] = useState<View>({ name: "home" });
  const [token, setTokenState] = useState(() => {
    const saved = localStorage.getItem("daliya-token") ?? "";
    return saved.startsWith("google-") ? "" : saved;
  });
  const [guestKey] = useState(getGuestKey);
  const [toast, setToast] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem("daliya-lang") === "bn" ? "bn" : "en"));
  const [authMode, setAuthMode] = useState<"login" | "register" | null>(null);
  CURRENT_LANG = lang;
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("daliya-lang", l); };
  useEffect(() => { document.documentElement.lang = lang === "bn" ? "bn" : "en"; }, [lang]);
  const toastTimer = useRef<number | undefined>(undefined);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  };

  const setToken = (next: string) => {
    setTokenState(next);
    if (next) localStorage.setItem("daliya-token", next);
    else localStorage.removeItem("daliya-token");
  };

  /* Normal phone+password login (owner, 2026-12-15 night): the
     session token persists in localStorage and is validated via
     api.getSession (auth/me) on load. */

  const navigate = (next: View) => {
    // Login is a modal over a white-ish blur, never a page (2026-12-14):
    // Profile / Saved while logged out open the same container.
    if (next.name === "login" || next.name === "register") { setAuthMode(next.name); return; }
    if ((next.name === "wishlist" || next.name === "account") && !user) { setAuthMode("login"); return; }
    setView(next);
    window.scrollTo({ top: 0 });
  };

  /* Search lives in the mobile bottom nav and opens in place: whichever
     page you are on stays exactly as it is (same page, same scroll
     position) and the search shutter slides down over that page's
     header. */
  const openMobileSearch = () => {
    setMobileSearchOpen(true);
  };

  /* Every page change starts at the very top — the scroll depth of the
     page you left never carries over to the page you open. Runs after
     the new page renders so nothing can restore the old position.
     Opening/closing search is not a page change, so it never scrolls. */
  useEffect(() => {
    setMobileSearchOpen(false);
    /* Drop focus from the tapped control first — otherwise the browser
       scrolls back to it (it may still exist on the new page, e.g. a
       footer or bottom-nav button) and undoes the reset. */
    (document.activeElement as HTMLElement | null)?.blur?.();
    const toTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      /* The shell scrolls an inner container, not the window — reset
         every element that is currently scrolled down. */
      document.querySelectorAll<HTMLElement>("*").forEach((el) => {
        if (el.scrollTop > 0) el.scrollTop = 0;
      });
    };
    toTop();
    const raf = window.requestAnimationFrame(toTop);
    const timer = window.setTimeout(toTop, 80);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [view]);

  const seed = useMutation({
    mutationFn: () => api.seedCatalog({}),
    onError: () => {},
    onSuccess: (data) => {
      if (data.seeded) queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const productsQuery = useQuery({
    queryKey: ["products"],
    queryFn: () => api.listProducts({}),
    /* Cached catalog renders live on repeat visits; marked stale from
       the start so a fresh copy still loads in the background. Once
       fresh it stays fresh for five minutes, so moving around the
       shop never waits on — or repeats — a catalog fetch. */
    initialData: readProductsCache,
    initialDataUpdatedAt: 0,
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });

  /* Keep the on-device catalog copy current for the next open. */
  useEffect(() => {
    const data = productsQuery.data;
    if (!data || data.products.length === 0) return;
    try {
      localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(data));
    } catch {
      /* storage full/unavailable — the shop still works without it */
    }
  }, [productsQuery.data]);

  /* Once per open, make sure every catalog product exists (seedCatalog
     only inserts missing slugs, never overwrites) so newly added
     products appear without anyone running anything by hand. */
  const seedTried = useRef(false);
  useEffect(() => {
    if (productsQuery.isPending || seedTried.current) return;
    seedTried.current = true;
    seed.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productsQuery.isPending, productsQuery.data]);

  /* Dismiss the white pulsing-logo splash (inline in index.html) the
     moment the catalog is on screen. A short ~300ms minimum keeps a
     cached, near-instant open from flashing the splash for a single
     frame, without making the shop feel like it is loading. */
  useEffect(() => {
    if (productsQuery.isPending) return;
    const splash = document.getElementById("daliya-splash");
    if (!splash) return;
    const remaining = Math.max(0, 300 - performance.now());
    let removeTimer: number | undefined;
    const hideTimer = window.setTimeout(() => {
      splash.classList.add("daliya-splash-hide");
      removeTimer = window.setTimeout(() => splash.remove(), 400);
    }, remaining);
    return () => {
      window.clearTimeout(hideTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
    };
  }, [productsQuery.isPending]);
  /* Session, cart and wishlist stay fresh for a minute so page changes
     render from cache instantly; mutations still invalidate and
     refetch them right away. */
  const sessionQuery = useQuery({
    queryKey: ["session", token],
    queryFn: () => api.getSession({ token }),
    staleTime: 60_000,
  });
  const cartQuery = useQuery({
    queryKey: ["cart", token, guestKey],
    queryFn: () => api.getCart({ token, guestKey }),
    staleTime: 60_000,
  });
  const wishlistQuery = useQuery({
    queryKey: ["wishlist", token],
    queryFn: () => api.getWishlist({ token }),
    staleTime: 60_000,
  });

  const products = useMemo(() => productsQuery.data?.products ?? [], [productsQuery.data]);
  const user = sessionQuery.data?.user ?? null;
  const cartLines = useMemo(() => cartQuery.data?.lines ?? [], [cartQuery.data]);
  const cartCount = cartLines.reduce((sum, l) => sum + l.qty, 0);
  const wishlistIds = wishlistQuery.data?.productIds ?? [];

  /* Cart and wishlist update on screen the instant they are tapped
     (optimistic), then reconcile with the server in the background —
     no waiting on a round-trip to see the change. A failed save rolls
     the screen back and explains itself in the toast. */
  const cartMutation = useMutation({
    mutationFn: async (args: { productId: number; qty: number }) =>
      await api.setCartItem({ token, guestKey, productId: args.productId, qty: args.qty }),
    onMutate: async (args) => {
      const key = ["cart", token, guestKey];
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<{ lines: CartLine[] }>(key);
      const product = products.find((p) => p.id === args.productId);
      if (previous && product) {
        const lines =
          args.qty <= 0
            ? previous.lines.filter((l) => l.product.id !== args.productId)
            : previous.lines.some((l) => l.product.id === args.productId)
              ? previous.lines.map((l) =>
                  l.product.id === args.productId ? { ...l, qty: args.qty } : l,
                )
              : [...previous.lines, { product, qty: args.qty }];
        queryClient.setQueryData(key, { lines });
      }
      return { previous };
    },
    onError: (error, _args, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["cart", token, guestKey], context.previous);
      }
      showToast(error.message);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  const wishMutation = useMutation({
    mutationFn: async (productId: number) => await api.toggleWishlist({ token, productId }),
    onMutate: async (productId) => {
      const key = ["wishlist", token];
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<{ productIds: number[] }>(key);
      if (previous) {
        const productIds = previous.productIds.includes(productId)
          ? previous.productIds.filter((id) => id !== productId)
          : [...previous.productIds, productId];
        queryClient.setQueryData(key, { productIds });
      }
      return { previous };
    },
    onError: (error, _productId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["wishlist", token], context.previous);
      }
      showToast(error.message);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["wishlist"] }),
  });

  const store: Store = {
    products,
    user,
    token,
    guestKey,
    cartLines,
    cartCount,
    cartQty: (productId) => cartLines.find((l) => l.product.id === productId)?.qty ?? 0,
    setQty: (product, qty) => cartMutation.mutate({ productId: product.id, qty }),
    wishlistIds,
    toggleWish: (product) => {
      if (!user) { setAuthMode("login"); return; }
      wishMutation.mutate(product.id);
    },
    view,
    navigate,
    mobileSearchOpen,
    setMobileSearchOpen,
    openMobileSearch,
    toast,
    showToast,
    setToken,
    flyToCart,
    lang, setLang,
    t: (text: string) => tr(text, lang),
    pn: (name: string) => productName(name, lang),
    openAuth: (mode) => setAuthMode(mode),
  };

  /* Every page change glides in with the same short, smooth
     transition (see .page-in) — navigation itself is instant, the
     animation only softens the swap and never blocks a tap. */
  const viewKey =
    view.name === "category"
      ? `category-${view.category}`
      : view.name === "product"
        ? `product-${view.slug}`
        : view.name === "searchResults"
          ? `search-${view.query}`
          : view.name === "orderDetail"
            ? `order-${view.id}`
            : view.name === "info"
              ? `info-${view.page}`
              : view.name;

  return (
    <StoreCtx.Provider value={store}>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Header />
        <main className="mx-auto w-full max-w-7xl px-3 pb-24 sm:px-5 md:pb-12">
          <div key={viewKey} className="page-in">
          {view.name === "home" && <CatalogView variant="home" />}
          {view.name === "category" && (
            <CatalogView key={view.category} variant="page" presetCategory={view.category} />
          )}
          {view.name === "offers" && <CatalogView key="offers" variant="page" dealsOnly />}
          {view.name === "searchResults" && (
            <CatalogView key={view.query} variant="page" presetQuery={view.query} />
          )}
          {view.name === "product" && <ProductView slug={view.slug} />}
          {view.name === "cart" && <CartView />}
          {view.name === "checkout" && <CheckoutView />}
          {view.name === "account" && <AccountView />}
          {view.name === "orders" && <OrdersView />}
          {view.name === "orderDetail" && <OrderDetailView id={view.id} justPlaced={view.justPlaced} />}
          {view.name === "wishlist" && <WishlistView />}
          {view.name === "info" && <InfoView page={view.page} />}
          </div>
        </main>
        <Footer />
        {authMode && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <button type="button" aria-label="Close" className="absolute inset-0 bg-white/70 backdrop-blur-md" onClick={() => setAuthMode(null)} />
            <div className="modal-in relative w-full max-w-md">
              <button type="button" aria-label="Close" onClick={() => setAuthMode(null)} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F6F1] text-[var(--dim)] transition hover:text-[var(--green)]"><X className="h-5 w-5" /></button>
              <AuthView mode={authMode} onDone={() => setAuthMode(null)} />
            </div>
          </div>
        )}
        <MobileNav />
        {toast && (
          <div
            role="status"
            className="fixed inset-x-0 bottom-20 z-50 mx-auto w-fit max-w-[92vw] rounded-lg border-l-4 border-[var(--orange)] bg-[var(--green-deep)] px-5 py-3 text-sm font-medium text-white shadow-lg md:bottom-6"
          >
            {toast}
          </div>
        )}
      </div>
    </StoreCtx.Provider>
  );
}

/* ---------------------------------- header --------------------------------- */

function Logo({ light = false }: { light?: boolean }) {
  const { navigate } = useStore();
  return (
    <button
      type="button"
      onClick={() => navigate({ name: "home" })}
      className="flex items-center gap-2"
      aria-label="Daliya home"
    >
      {/* Original lockup: orange shopping basket + "Daliya." in bold
          dark green with the orange dot. No background box, no border. */}
      <span className="flex items-center justify-center text-[#F97316]">
        <ShoppingBasket className="h-8 w-8" strokeWidth={2.2} />
      </span>
      <span
        className={`text-[26px] font-bold leading-none tracking-[-0.01em] ${
          light ? "text-white" : "text-[var(--green-deep)]"
        }`}
      >
        Daliya<span className="text-[#F97316]">.</span>
      </span>
    </button>
  );
}

/* The one loading visual in the shop: the Daliya logo upright and
   gently pulsing inside its sweeping arcs, same as the opening
   splash. No skeleton screens, no loading text. */
function LogoSpinner({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="flex flex-col items-center justify-center gap-2 py-16">
      <span className="logo-pulse-wrap">
        <ShoppingBasket className="logo-pulse h-12 w-12 text-[#F97316]" aria-hidden="true" />
      </span>
      <span className="text-[26px] font-bold leading-none tracking-[-0.01em] text-[var(--green-deep)]">
        Daliya<span className="text-[#F97316]">.</span>
      </span>
    </div>
  );
}

function Header() {
  const { navigate, products, view, cartCount, user, mobileSearchOpen, setMobileSearchOpen, t, pn, lang, setLang } = useStore();
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const wasMobileSearchOpen = useRef(false);
  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 2) return [];
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [search, products]);

  /* Phone suggestions: match from the first letter, across name, category
     and brand, with name matches first. */
  const mobileQuery = search.trim();
  const mobileSuggestions = useMemo(() => {
    const q = mobileQuery.toLowerCase();
    if (!q) return [];
    const rank = (p: Product) =>
      p.name.toLowerCase().startsWith(q) ? 0 : p.name.toLowerCase().includes(q) ? 1 : 2;
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      )
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 6);
  }, [mobileQuery, products]);

  const submitSearch = () => {
    if (!search.trim()) return;
    setFocused(false);
    setMobileSearchOpen(false);
    navigate({ name: "searchResults", query: search.trim() });
  };

  const closeMobileSearch = () => setMobileSearchOpen(false);

  /* Focus the field as the shutter lands; when it closes, clear the
     typed text so the next open starts fresh. */
  useEffect(() => {
    if (mobileSearchOpen) {
      wasMobileSearchOpen.current = true;
      const timer = window.setTimeout(
        () => mobileInputRef.current?.focus({ preventScroll: true }),
        320,
      );
      return () => window.clearTimeout(timer);
    }
    if (wasMobileSearchOpen.current) {
      wasMobileSearchOpen.current = false;
      setSearch("");
      setFocused(false);
      mobileInputRef.current?.blur();
    }
  }, [mobileSearchOpen]);

  /* Shutter choreography: the panel rolls down from the very top with a
     spring settle (a touch of overshoot, then it rests), and rolls back
     up faster with an accelerating ease. Its contents arrive staggered
     just behind the rolling edge, and leave together on close. */
  const shutterStyle = {
    transform: mobileSearchOpen ? "translateY(0px)" : "translateY(calc(-100% - 28px))",
    transitionProperty: "transform, visibility, box-shadow",
    transitionDuration: mobileSearchOpen ? "640ms, 0ms, 640ms" : "420ms, 420ms, 420ms",
    transitionTimingFunction: mobileSearchOpen
      ? "cubic-bezier(0.3, 1.16, 0.42, 1), linear, ease-out"
      : "cubic-bezier(0.55, 0.06, 0.82, 0.4), linear, ease-in",
    boxShadow: mobileSearchOpen
      ? "0 24px 48px rgba(6,46,32,0.22), 0 6px 18px rgba(6,46,32,0.12)"
      : "0 0 0 rgba(6,46,32,0)",
  } as const;
  const shutterItem = (delayMs: number) => ({
    opacity: mobileSearchOpen ? 1 : 0,
    transform: mobileSearchOpen ? "translateY(0px)" : "translateY(-14px)",
    transitionProperty: "opacity, transform, box-shadow",
    transitionDuration: mobileSearchOpen ? "480ms" : "180ms",
    transitionTimingFunction: "cubic-bezier(0.22, 1.12, 0.36, 1)",
    transitionDelay: mobileSearchOpen ? `${delayMs}ms` : "0ms",
  });

  /* Bold the typed part inside a suggestion's name. */
  const highlightedName = (name: string) => {
    const q = mobileQuery.toLowerCase();
    const at = name.toLowerCase().indexOf(q);
    if (!q || at < 0) return name;
    return (
      <>
        {name.slice(0, at)}
        <mark className="rounded-sm bg-[rgba(249,115,22,0.18)] px-px font-bold text-[var(--green-deep)]">
          {name.slice(at, at + q.length)}
        </mark>
        {name.slice(at + q.length)}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      {/* Tapping anywhere outside the open search shutter closes it. A
          soft green-tinted dim (no blur) fades in with the shutter so
          the rolling panel reads as a layer above the page. Always
          mounted so the fade runs both ways. */}
      <div
        aria-hidden="true"
        onClick={closeMobileSearch}
        style={{
          opacity: mobileSearchOpen ? 1 : 0,
          visibility: mobileSearchOpen ? "visible" : "hidden",
          pointerEvents: mobileSearchOpen ? "auto" : "none",
          transitionProperty: "opacity, visibility",
          transitionDuration: mobileSearchOpen ? "520ms, 0ms" : "360ms, 360ms",
          transitionTimingFunction: "ease-out, linear",
        }}
        className="fixed inset-0 z-10 cursor-default bg-[rgba(6,46,32,0.16)] motion-reduce:transition-none md:hidden"
      />
      <div className="bg-white pt-safe">
        <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:px-5 md:gap-5">
          {/* Three-line menu on the left, mobile and PC alike */}
          <button
            type="button"
            className="shrink-0 rounded-lg p-1"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          {/* Logo: centred on mobile; on PC it sits on the left, right
              beside the three-line button (owner, 2026-12-13) */}
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:static md:shrink-0 md:translate-x-0 md:translate-y-0">
            <Logo />
          </span>
          {/* PC search bar — inside the header row itself, between the
              logo and the cart/profile icons (owner, 2026-12-13).
              Mobile search stays in the bottom-nav shutter below. */}
          <div className="hidden min-w-0 flex-1 md:flex md:justify-center">
            <div className="relative min-w-0 w-full max-w-xl">
              <div className="search-bar flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[#EFF6F0] px-4 py-2.5">
                <Search className="search-icon h-4 w-4 shrink-0 text-[var(--green)]" />
                <input
                  aria-label="Search products"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--dim)]"
                  placeholder={t("Search your products, Categories or Brands")}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => window.setTimeout(() => setFocused(false), 150)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitSearch();
                  }}
                />
                {search && (
                  <button type="button" aria-label="Clear search" onClick={() => setSearch("")}>
                    <X className="h-4 w-4 text-[var(--dim)]" />
                  </button>
                )}
              </div>
              {focused && suggestions.length > 0 && (
                <ul className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-xl">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-[#EAF3EC]"
                        onClick={() => {
                          setSearch("");
                          navigate({ name: "product", slug: p.slug });
                        }}
                      >
                        <img src={IMAGES[p.imageKey]} alt="" className="h-9 w-9 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1 truncate text-sm">{pn(p.name)}</span>
                        <span className="text-sm font-bold text-[var(--orange)]">{taka(p.price)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {/* Top-right icons, no background, no border: Cart everywhere,
              Profile on PC (mobile profile lives in the bottom nav) */}
          <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
            <button
              type="button"
              data-cart-target
              className={`relative flex h-10 w-10 items-center justify-center transition-colors ${
                view.name === "cart" ? "text-[#F97316]" : "text-[var(--green)]"
              }`}
              aria-label="Cart"
              onClick={() => navigate({ name: "cart" })}
            >
              <ShoppingBasket className="h-6 w-6" />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="pop absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-lg bg-[#F97316] px-0.5 text-[10px] font-bold text-white"
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className={`relative hidden h-10 w-10 items-center justify-center transition-colors md:flex ${
                view.name === "account" || view.name === "login" || view.name === "register"
                  ? "text-[#F97316]"
                  : "text-[var(--green)]"
              }`}
              aria-label="Profile"
              onClick={() => navigate(user ? { name: "account" } : { name: "login" })}
            >
              <UserIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
        {/* Phone search shutter: a white header-style panel that rolls
            down from the very top of the site like a shutter and covers
            the header, on whichever page is open — the page itself does
            not change or scroll. It lands with a soft spring settle,
            contents staggered in behind the rolling edge, a gradient
            lip + handle along its bottom edge and a deep soft shadow.
            Inside: only the search bar itself, full width — white field
            with a green border, green search button (owner, 2026-12-13:
            no heading/logo line, no back arrow). Typing expands product
            suggestions smoothly below the bar. */}
        <div
          aria-hidden={!mobileSearchOpen}
          style={shutterStyle}
          className={`absolute inset-x-0 top-0 z-20 rounded-b-lg bg-white will-change-transform motion-reduce:transition-none md:hidden ${
            mobileSearchOpen ? "visible" : "invisible"
          }`}
        >
          {/* White extension above the panel: when the spring overshoots
              a few px past its resting place, no gap opens at the top. */}
          <div aria-hidden="true" className="absolute -top-12 inset-x-0 h-12 bg-white" />
          <div className="pt-safe">
            <div className="px-3 pb-2.5 pt-3 sm:px-5">
              <div className="flex items-center">
                <div
                  style={shutterItem(120)}
                  className="search-bar flex h-12 min-w-0 flex-1 items-center gap-1 rounded-lg border-[1.5px] border-[var(--green)] bg-[#EFF6F0] pl-3.5 pr-1 shadow-[0_4px_14px_rgba(10,61,44,0.10)]"
                >
                  <input
                    ref={mobileInputRef}
                    aria-label="Search products"
                    tabIndex={mobileSearchOpen ? 0 : -1}
                    /* The green border + ring on the field wrapper is the
                       focus indicator; no orange outline inside it. */
                    style={{ outline: "none" }}
                    className="min-w-0 flex-1 bg-transparent text-[15px] placeholder:text-[var(--dim)]"
                    placeholder={t("Search products, categories")}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") submitSearch();
                      if (e.key === "Escape") closeMobileSearch();
                    }}
                  />
                  {search && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      tabIndex={mobileSearchOpen ? 0 : -1}
                      onClick={() => {
                        setSearch("");
                        mobileInputRef.current?.focus({ preventScroll: true });
                      }}
                      className="clear-in flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F4F6F1] text-[var(--dim)] transition active:scale-95"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Search"
                    tabIndex={mobileSearchOpen ? 0 : -1}
                    onClick={submitSearch}
                    style={{
                      opacity: mobileSearchOpen ? 1 : 0,
                      transform: mobileSearchOpen ? "translateX(0px) scale(1)" : "translateX(10px) scale(0.85)",
                      transitionProperty: "opacity, transform",
                      transitionDuration: mobileSearchOpen ? "480ms" : "180ms",
                      transitionTimingFunction: "cubic-bezier(0.34, 1.3, 0.64, 1)",
                      transitionDelay: mobileSearchOpen ? "220ms" : "0ms",
                    }}
                    className="flex h-10 w-11 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[var(--green-bright)] to-[var(--green-deep)] text-white shadow-[0_4px_12px_rgba(10,61,44,0.35)] active:scale-95 motion-reduce:transition-none"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </div>
              {/* Suggestions expand the shutter smoothly (grid-rows
                  transition on a wrapper that never unmounts) instead of
                  the panel jumping taller on the first keystroke. */}
              <div
                style={{
                  display: "grid",
                  gridTemplateRows: mobileQuery.length > 0 ? "1fr" : "0fr",
                  opacity: mobileQuery.length > 0 ? 1 : 0,
                  transitionProperty: "grid-template-rows, opacity",
                  transitionDuration: "420ms, 300ms",
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1), ease-out",
                }}
                className="motion-reduce:transition-none"
              >
                <div className="min-h-0 overflow-hidden">
                  {mobileQuery.length > 0 && (
                <div className="mt-3 overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-[0_10px_28px_rgba(6,46,32,0.10)]">
                  {mobileSuggestions.length > 0 ? (
                    <>
                      <p className="flex items-center justify-between bg-[#F4F6F1] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--dim)]">
                        <span>{t("Suggestions")}</span>
                        <span className="normal-case tracking-normal">
                          {lang === "bn" ? bnNum(mobileSuggestions.length) : mobileSuggestions.length} {t("found")}
                        </span>
                      </p>
                      <ul className="max-h-[52dvh] divide-y divide-[var(--border)] overflow-y-auto">
                        {mobileSuggestions.map((p, i) => (
                          <li key={p.id} className="suggest-in" style={{ animationDelay: `${60 + i * 55}ms` }}>
                            <button
                              type="button"
                              tabIndex={mobileSearchOpen ? 0 : -1}
                              aria-label={`Open ${p.name}`}
                              className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-[#EAF3EC] active:bg-[#EAF3EC]"
                              onClick={() => {
                                setSearch("");
                                setMobileSearchOpen(false);
                                navigate({ name: "product", slug: p.slug });
                              }}
                            >
                              <img
                                src={IMAGES[p.imageKey]}
                                alt=""
                                className="h-11 w-11 shrink-0 rounded-lg bg-[#FAFBF8] object-cover"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium text-[var(--text)]">
                                  {highlightedName(pn(p.name))}
                                </span>
                                <span className="mt-0.5 block truncate text-xs text-[var(--dim)]">
                                  {t(p.category)} · {wl(p.weightLabel, lang)}
                                </span>
                              </span>
                              <span className="shrink-0 text-right">
                                <span className="block text-sm font-bold leading-tight text-[var(--orange)]">
                                  {taka(p.price)}
                                </span>
                                {p.oldPrice && (
                                  <span className="block text-xs leading-tight text-[var(--dim)] line-through">
                                    {taka(p.oldPrice)}
                                  </span>
                                )}
                              </span>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--dim)]" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="suggest-in px-4 py-5 text-center">
                      <Search className="mx-auto h-6 w-6 text-[var(--dim)]" />
                      <p className="mt-2 text-sm font-semibold">
                        No products found for “{mobileQuery}”
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--dim)]">
                        Try another name, category or brand.
                      </p>
                    </div>
                  )}
                </div>
                  )}
                </div>
              </div>
            </div>
            {/* The shutter's bottom edge: a small handle above a green→
                orange gradient lip, so the rolling layer has a clear,
                finished edge over the page (with a light sweep as it
                lands). */}
            <div aria-hidden="true" className="flex flex-col items-center">
              <span className="mb-1.5 h-1 w-10 rounded-[4px] bg-[#D8E2D8]" />
              <span
                className={`shutter-lip block h-[3px] w-full rounded-b-lg ${mobileSearchOpen ? "shutter-lip-landed" : ""}`}
              />
            </div>
          </div>
        </div>
        {/* No separate search row and no menu row under the header —
            on PC the search bar lives in the header row above, and
            those links live in the sidebar, on PC just like on mobile */}
      </div>
      <div
        className={`fixed inset-0 z-50 ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ease-out ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`sidebar-scroll absolute inset-y-0 left-0 w-64 overflow-y-auto bg-white p-5 shadow-xl transition-transform duration-300 ease-out will-change-transform md:w-80 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
            <div className="mb-5 flex items-center justify-between">
              <Logo />
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            {/* The same sections that sit above the hero on the homepage,
                at the top of the sidebar — each opens its own page */}
            <nav aria-label="Categories">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
                {t("Categories")}
              </h3>
              {[...new Set(products.map((p) => p.category))].map((c) => {
                const imgKey = products.find((p) => p.category === c)?.imageKey;
                const active = view.name === "category" && view.category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    aria-label={`Open the ${c} page`}
                    className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-[15px] font-medium transition ${
                      active ? "bg-[var(--orange-soft)] font-semibold text-[var(--orange-deep)]" : "hover:bg-[var(--orange-soft)]"
                    }`}
                    onClick={() => {
                      setMenuOpen(false);
                      navigate({ name: "category", category: c });
                    }}
                  >
                    <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-[#FAFBF8]">
                      {imgKey && IMAGES[imgKey] ? (
                        <img src={IMAGES[imgKey]} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center text-[var(--green)]"><Leaf className="h-5 w-5" /></span>
                      )}
                    </span>
                    {t(c)}
                  </button>
                );
              })}
            </nav>
            <div aria-hidden="true" className="my-4 border-t border-[var(--orange-line)]" />
            {/* The links that used to sit under the PC search bar live here now */}
            <nav aria-label="Main">
              {(
                [
                  ["Delivery", { name: "info", page: "delivery" } as View],
                  ["Deals & Offers", { name: "offers" } as View],
                  ["Help & Support", { name: "info", page: "help" } as View],
                  ["Returns", { name: "info", page: "help" } as View],
                  ["FAQs", { name: "info", page: "help" } as View],
                  ["Email Support", { name: "info", page: "help" } as View],
                ] as [string, View][]
              ).map(([label, target]) => (
                <button
                  key={label}
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-2.5 text-left text-[15px] font-medium transition hover:bg-[var(--orange-soft)] hover:text-[var(--orange-deep)]"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(target);
                  }}
                >
                  {label === "Deals & Offers" && <BadgePercent className="h-4 w-4 text-[var(--sale)]" />}
                  {t(label)}
                </button>
              ))}
            </nav>
            <div aria-hidden="true" className="my-4 border-t border-[var(--orange-line)]" />
            {(
              [
                ["My Orders", { name: "orders" } as View],
                ["Wishlist", { name: "wishlist" } as View],
                ["Account", { name: "account" } as View],
              ] as [string, View][]
            ).map(([label, target]) => (
              <button
                key={label}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                className="block w-full rounded-lg px-2 py-2.5 text-left text-[15px] font-medium transition hover:bg-[var(--orange-soft)] hover:text-[var(--orange-deep)]"
                onClick={() => {
                  setMenuOpen(false);
                  navigate(target);
                }}
              >
                {t(label)}
              </button>
            ))}
            <div aria-hidden="true" className="my-4 border-t border-[var(--border)]" />
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">{t("Language")}</h3>
            <div className="relative grid grid-cols-2 rounded-lg border border-[var(--border)] bg-[#F4F6F1] p-1" role="group" aria-label="Language">
              <span aria-hidden="true" className="absolute inset-y-1 w-[calc(50%-4px)] rounded-md bg-[var(--green)] shadow transition-transform duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)]" style={{ transform: lang === "bn" ? "translateX(calc(100% + 4px))" : "translateX(4px)", left: 0 }} />
              {(["en", "bn"] as Lang[]).map((l) => (
                <button key={l} type="button" tabIndex={menuOpen ? 0 : -1} aria-pressed={lang === l} onClick={() => setLang(l)} className={`relative z-10 rounded-md py-2 text-sm font-semibold transition-colors duration-300 ${lang === l ? "text-white" : "text-[var(--dim)]"}`}>
                  {l === "en" ? "English" : "বাংলা"}
                </button>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-1.5 text-sm text-[var(--dim)]">
              <MapPin className="h-4 w-4 text-[var(--orange)]" /> {t("Deliver to Dhaka, Bangladesh")}
            </p>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { navigate, products, t } = useStore();
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const link = "block py-0.5 text-[13px] text-white/70 transition hover:text-[#F97316] text-left";
  return (
    <footer className="bg-[var(--green-deep)] text-white">
      <div className="mx-auto grid max-w-7xl gap-3 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-white/70">
            {t("Fresh groceries delivered across Dhaka, Bangladesh.")}
          </p>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-white/70">
            <Truck className="h-4 w-4 text-[#F97316]" /> {t("Free delivery on orders over ৳2,000")}
          </p>
        </div>
        <nav aria-label="Categories">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white">{t("Categories")}</h3>
          {categories.map((c) => (
            <button key={c} type="button" className={link} onClick={() => navigate({ name: "category", category: c })}>
              {t(c)}
            </button>
          ))}
        </nav>
        <nav aria-label="Company">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white">{t("Company")}</h3>
          <button type="button" className={link} onClick={() => navigate({ name: "info", page: "about" })}>{t("About Daliya")}</button>
          <button type="button" className={link} onClick={() => navigate({ name: "info", page: "delivery" })}>{t("Delivery Info")}</button>
          <button type="button" className={link} onClick={() => navigate({ name: "offers" })}>{t("Deals & Offers")}</button>
          <button type="button" className={link} onClick={() => navigate({ name: "orders" })}>{t("Track Your Order")}</button>
        </nav>
        <nav aria-label="Support">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white">{t("Support")}</h3>
          <button type="button" className={link} onClick={() => navigate({ name: "info", page: "help" })}>{t("Help & Support")}</button>
          <button type="button" className={link} onClick={() => navigate({ name: "info", page: "help" })}>{t("Returns & Refunds")}</button>
          <button type="button" className={link} onClick={() => navigate({ name: "info", page: "help" })}>{t("FAQs")}</button>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-white/70">
            <CreditCard className="h-4 w-4 text-[#F97316]" /> {t("Cash on Delivery & bKash accepted")}
          </p>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center text-xs text-white/50">
          © 2026 Daliya — {t("Fresh groceries delivered across Dhaka, Bangladesh.")}
        </p>
      </div>
    </footer>
  );
}

function MobileNav() {
  const { view, navigate, user, mobileSearchOpen, setMobileSearchOpen, openMobileSearch, t } = useStore();

  /* Selection (owner, 2026-12-13): the bar keeps its normal white
     background and the tapped tab gets no orange background at all —
     only its icon and label turn the exact logo orange, smoothly,
     and the icon pops once. Order is Home, Offer, Search, Saved,
     Profile (Search and Saved swapped places, owner 2026-12-13);
     while search is open it owns the selection. */
  const go = (next: View) => {
    setMobileSearchOpen(false);
    navigate(next);
  };
  const items = [
    { label: "Home", Icon: Home, active: !mobileSearchOpen && view.name === "home", onClick: () => go({ name: "home" }) },
    { label: "Offer", Icon: BadgePercent, active: !mobileSearchOpen && view.name === "offers", onClick: () => go({ name: "offers" }) },
    {
      label: "Search",
      Icon: Search,
      active: mobileSearchOpen,
      onClick: () => (mobileSearchOpen ? setMobileSearchOpen(false) : openMobileSearch()),
    },
    { label: "Saved", Icon: Bookmark, active: !mobileSearchOpen && view.name === "wishlist", onClick: () => go({ name: "wishlist" }) },
    {
      label: "Profile",
      Icon: UserIcon,
      active: !mobileSearchOpen && (view.name === "account" || view.name === "login" || view.name === "register"),
      onClick: () => go(user ? { name: "account" } : { name: "login" }),
    },
  ];
  /* While the search shutter is open the whole bottom nav slides away
     (owner, 2026-12-13); tapping elsewhere closes the shutter and the
     nav slides back up. */
  return (
    <nav
      aria-label="Mobile"
      aria-hidden={mobileSearchOpen}
      style={{
        transform: mobileSearchOpen ? "translateY(110%)" : "translateY(0px)",
        visibility: mobileSearchOpen ? "hidden" : "visible",
        pointerEvents: mobileSearchOpen ? "none" : "auto",
        transitionProperty: "transform, visibility",
        transitionDuration: mobileSearchOpen ? "420ms, 420ms" : "480ms, 0ms",
        transitionTimingFunction: mobileSearchOpen
          ? "cubic-bezier(0.55, 0.06, 0.82, 0.4), linear"
          : "cubic-bezier(0.3, 1.12, 0.42, 1), linear",
      }}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[var(--border)] bg-white/95 pb-safe backdrop-blur will-change-transform motion-reduce:transition-none md:hidden"
    >
      {items.map(({ label, Icon, active, onClick }) => (
        <button
          key={label}
          type="button"
          aria-current={active ? "page" : undefined}
          aria-expanded={label === "Search" ? mobileSearchOpen : undefined}
          tabIndex={mobileSearchOpen ? -1 : 0}
          onClick={onClick}
          className={`relative z-10 flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] transition-[color,transform] duration-300 active:scale-95 motion-reduce:transition-none ${
            active ? "font-semibold text-[var(--orange)]" : "font-medium text-[var(--dim)]"
          }`}
        >
          <span key={active ? "on" : "off"} className={active ? "nav-icon-pop" : undefined}>
            <Icon className="h-5 w-5" />
          </span>
          {t(label)}
        </button>
      ))}
    </nav>
  );
}

/* ------------------------------ catalog views ------------------------------ */

function QtyStepper({ product, small = false }: { product: Product; small?: boolean }) {
  const { cartQty, setQty } = useStore();
  const qty = cartQty(product.id);
  const btn = `${small ? "h-8 w-8" : "h-9 w-9"} flex items-center justify-center rounded-lg bg-[var(--green)] text-white disabled:opacity-40`;
  if (qty === 0) {
    return (
      <button
        type="button"
        className={btn}
        aria-label={`Add ${product.name} to cart`}
        disabled={product.stock === 0}
        onClick={(e) => {
          e.stopPropagation();
          setQty(product, 1);
        }}
      >
        <Plus className="h-5 w-5" />
      </button>
    );
  }
  return (
    <span className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className={`${small ? "h-8 w-8" : "h-9 w-9"} flex items-center justify-center rounded-lg border border-[var(--green)] text-[var(--green)]`}
        aria-label={`Remove one ${product.name}`}
        onClick={() => setQty(product, qty - 1)}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-5 text-center text-sm font-bold" aria-label={`Quantity ${qty}`}>{qty}</span>
      <button
        type="button"
        className={btn}
        aria-label={`Add one more ${product.name}`}
        disabled={qty >= product.stock}
        onClick={() => setQty(product, qty + 1)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </span>
  );
}

/* Product card — the design from the reference image the owner sent:
   white card with a light border, orange word badge top-left, green
   "Save X%" badge top-right, product photo on white, name + weight,
   orange price with the old price struck through beside it, and a
   full-width outlined green Add To Cart button at the bottom (owner,
   2026-12-13: the site's own green, and one click saves the product
   straight into the cart — the button never turns into a quantity
   stepper; quantity is changed on the product page or in the cart). */
function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { navigate, cartQty, setQty, showToast, flyToCart, t, pn, lang } = useStore();
  const cardRef = useRef<HTMLElement | null>(null);
  const img = IMAGES[product.imageKey];
  const qty = cartQty(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  /* Discount badges ("-10%") are covered by the green Save badge; only
     word badges (Popular / Best Seller / Fresh) sit top-left. */
  const wordBadge = product.badge && !product.badge.startsWith("-") ? product.badge : null;
  const badgeLabel = wordBadge === "Best Seller" ? "Best Selling" : wordBadge;
  return (
    <article
      ref={cardRef}
      className="fade-up group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-[#E6E8EB] bg-white p-3"
      onClick={() => navigate({ name: "product", slug: product.slug })}
    >
      {badgeLabel && (
        <span className="absolute left-0 top-0 z-10 rounded-br-md bg-[#F97316] px-2.5 py-1 text-[11px] font-medium leading-tight text-white sm:text-xs">{t(badgeLabel)}</span>
      )}
      {product.stock === 0 ? (
        <span className="absolute right-0 top-0 z-10 rounded-bl-md bg-[#374151] px-2.5 py-1 text-[11px] font-medium leading-tight text-white sm:text-xs">{t("Out of stock")}</span>
      ) : discount > 0 ? (
        <span className="absolute right-0 top-0 z-10 rounded-bl-md bg-[#2BAE7F] px-2.5 py-1 text-[11px] font-medium leading-tight text-white sm:text-xs">{t("Save")} {lang === "bn" ? bnNum(discount) : discount}%</span>
      ) : null}
      <div className="relative aspect-square overflow-hidden bg-white">
        {img ? (
          <img
            src={img}
            alt={product.name}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={eager ? "high" : "auto"}
            className="h-full w-full object-contain p-[6%]"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-[var(--dim)]"><Leaf className="h-10 w-10" /></span>
        )}
      </div>
      <h3 className="mt-3 line-clamp-2 min-h-11 text-base font-medium leading-snug text-[#1F2A37]">
        {pn(product.name)} {wl(product.weightLabel, lang)}
      </h3>
      <div className="mt-auto pt-2">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="whitespace-nowrap text-lg font-bold leading-none text-[var(--orange)] sm:text-xl">
            {taka(product.price).replace(".00","").replace(".০০","")}
          </span>
          {product.oldPrice && (
            <span className="whitespace-nowrap text-sm leading-none text-[#9CA3AF] line-through">
              {taka(product.oldPrice).replace(".00","").replace(".০০","")}
            </span>
          )}
        </p>
        {/* One click saves one into the cart; the button itself never
            changes into a quantity stepper. */}
        <button
          type="button"
          disabled={product.stock === 0 || qty >= product.stock}
          aria-label={`Add ${product.name} to cart`}
          onClick={(e) => {
            e.stopPropagation();
            flyToCart(cardRef.current);
            setQty(product, qty + 1);
            showToast(lang === "bn" ? `${pn(product.name)} কার্টে যোগ হয়েছে।` : `Added ${product.name} to your cart.`);
          }}
          className="mt-3 flex h-[38px] w-full items-center justify-center gap-2 rounded-md border-[1.5px] border-[#F97316] bg-white text-sm font-medium text-[#F97316] transition hover:bg-[#F97316] hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:border-[#D1D5DB] disabled:text-[#9CA3AF] disabled:hover:bg-white sm:text-[15px]"
        >
          <ShoppingCart className="h-[18px] w-[18px]" />
          {product.stock === 0 ? t("Out of Stock") : t("Add To Cart")}
        </button>
      </div>
    </article>
  );
}

/* ------------------------------ hero slider ------------------------------ */
/* Designed Daliya banners (1920×800, logo and offer text baked in), no
   dots. Auto-slides, swipeable on touch. Arrows never show on mobile; on
   PC each arrow slides in only while its own side of the banner is
   hovered. The track keeps the banners' exact 12:5 ratio so the whole
   design — logo, headline and product — stays in frame, uncropped, at
   every width. */

const HERO_SLIDES = [
  { src: heroBanner1VegetablesImg, alt: "Daliya — fresh vegetables, order now" },
  { src: heroBanner2FruitsImg, alt: "Daliya — fresh fruits, order now" },
  { src: heroBanner3DailyBazarImg, alt: "Daliya — daily bazar essentials, order now" },
  { src: heroBanner4DeliveryImg, alt: "Daliya — home delivery to your door" },
  { src: heroBanner5MeatImg, alt: "Daliya — fresh meat, order now" },
  { src: heroBanner6GroceryOfferImg, alt: "Daliya — grocery offer, order now" },
  { src: heroBanner7FreeDeliveryImg, alt: "Daliya — free delivery on orders over ৳2,000" },
];

function HeroSlider() {
  const count = HERO_SLIDES.length;
  /* Seamless infinite loop, always sliding right-to-left: the track holds
     a clone of the last banner before the real ones and a clone of the
     first after them (positions 0 and count+1; real banners are
     1..count). Sliding past either end lands on a clone that looks
     identical to the banner at the other end, then snaps to that real
     banner with the transition off — so it never slides in reverse. */
  const [index, setIndex] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const indexRef = useRef(1);

  const setIdx = (next: number) => {
    indexRef.current = next;
    setIndex(next);
  };

  const move = (dir: 1 | -1) => {
    const cur = indexRef.current;
    if (cur === 0 || cur === count + 1) {
      /* Mid-wrap on a clone (fast manual swipes can land here): jump
         invisibly to the identical real banner first, then slide on.
         The index can never run past a clone, so no blank frame. */
      const real = cur === 0 ? count : 1;
      setAnimate(false);
      setIdx(real);
      window.requestAnimationFrame(() => {
        setAnimate(true);
        setIdx(real + dir);
      });
      return;
    }
    setAnimate(true);
    setIdx(cur + dir);
  };

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => move(1), 3500);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, count]);

  const onTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName !== "transform") return;
    if (indexRef.current === count + 1) {
      setAnimate(false);
      setIdx(1);
    } else if (indexRef.current === 0) {
      setAnimate(false);
      setIdx(count);
    }
  };

  const track = [
    { ...HERO_SLIDES[count - 1]!, clone: true },
    ...HERO_SLIDES.map((s) => ({ ...s, clone: false })),
    { ...HERO_SLIDES[0]!, clone: true },
  ];

  return (
    <section
      aria-label="Featured fresh groceries"
      className="fade-up relative mt-3 overflow-hidden rounded-lg bg-[var(--green)] md:mt-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        setPaused(false);
        const end = e.changedTouches[0]?.clientX;
        if (start === null || end === undefined) return;
        const dx = end - start;
        if (Math.abs(dx) < 40) return;
        move(dx < 0 ? 1 : -1);
      }}
    >
      <div
        className={`flex aspect-[12/5] w-full ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTransitionEnd={onTransitionEnd}
      >
        {track.map((slide, i) => (
          <img
            key={`${slide.alt}-${i}`}
            src={slide.src}
            alt={slide.clone ? "" : slide.alt}
            aria-hidden={slide.clone || undefined}
            draggable={false}
            decoding="async"
            fetchPriority={i === 1 ? "high" : "low"}
            className="h-full w-full shrink-0 select-none object-cover object-center"
          />
        ))}
      </div>
      {/* PC-only hover zones: each side reveals only its own arrow,
          sliding in from that edge with a soft scrim. Hidden on mobile,
          where swiping moves between slides. */}
      <div className="group/left absolute inset-y-0 left-0 z-10 hidden w-[18%] lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover/left:opacity-100 motion-reduce:transition-none"
        />
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => move(-1)}
          className="group/btn absolute left-4 top-1/2 flex h-10 w-10 -translate-x-4 -translate-y-1/2 scale-90 items-center justify-center rounded-lg bg-black/35 text-white opacity-0 shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black/60 focus-visible:translate-x-0 focus-visible:scale-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 group-hover/left:translate-x-0 group-hover/left:scale-100 group-hover/left:opacity-100 motion-reduce:transition-none"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:-translate-x-0.5 motion-reduce:transition-none" />
        </button>
      </div>
      <div className="group/right absolute inset-y-0 right-0 z-10 hidden w-[18%] lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/30 via-black/10 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover/right:opacity-100 motion-reduce:transition-none"
        />
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => move(1)}
          className="group/btn absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 translate-x-4 scale-90 items-center justify-center rounded-lg bg-black/35 text-white opacity-0 shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black/60 focus-visible:translate-x-0 focus-visible:scale-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 group-hover/right:translate-x-0 group-hover/right:scale-100 group-hover/right:opacity-100 motion-reduce:transition-none"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5 motion-reduce:transition-none" />
        </button>
      </div>
    </section>
  );
}

/* --------------------------- custom filter dropdown --------------------------- */

interface FilterOption {
  value: string;
  label: string;
}

function FilterDropdown({
  ariaLabel,
  value,
  options,
  onChange,
  className = "",
  align = "left",
}: {
  ariaLabel: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  className?: string;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];
  const isDefault = selected?.value === options[0]?.value;

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-[13px] font-medium transition ${
          open
            ? "border-[var(--orange-deep)] bg-[var(--orange-deep)] text-white shadow-[0_4px_14px_rgba(249,115,22,0.30)]"
            : isDefault
              ? "border-[var(--border)] bg-white text-[var(--text)] hover:border-[var(--orange)] hover:text-[var(--orange-deep)]"
              : "border-[var(--orange)] bg-[var(--orange-soft)] text-[var(--orange-deep)] hover:bg-[rgba(249,115,22,0.18)]"
        }`}
      >
        {selected?.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`dropdown-pop absolute top-full z-30 mt-2 max-h-64 min-w-44 overflow-auto rounded-lg border border-[var(--border)] bg-white p-1.5 shadow-[0_16px_40px_rgba(20,35,27,0.16)] ${align === "right" ? "right-0" : "left-0"}`}
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left text-[13px] transition ${
                    active
                      ? "bg-[var(--orange-deep)] font-semibold text-white"
                      : "font-medium text-[var(--text)] hover:bg-[var(--orange-soft)] hover:text-[var(--orange-deep)]"
                  }`}
                >
                  {o.label}
                  {active && <Check className="h-4 w-4 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* Home single-type rows (2026-12-14): Honey / Chips / Oil & Ghee, one
   line each, auto-sliding one step every ~2s, reversing at the end and
   looping back and forth; hand-slideable, PC buttons, no mobile buttons. */
function ProductRow({ title, match }: { title: string; match: (p: Product) => boolean }) {
  const { products, t } = useStore();
  const items = useMemo(() => products.filter(match), [products]); // eslint-disable-line react-hooks/exhaustive-deps
  const ref = useRef<HTMLDivElement>(null);
  const dir = useRef(1);
  const paused = useRef(false);
  const step = (d: number) => {
    const el = ref.current; if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const w = card ? card.offsetWidth + 12 : 220;
    el.scrollBy({ left: d * w, behavior: "smooth" });
  };
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const el = ref.current; if (!el || paused.current) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 4) return;
      if (el.scrollLeft >= max - 4) dir.current = -1;
      if (el.scrollLeft <= 4) dir.current = 1;
      step(dir.current);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [items.length]);
  if (items.length === 0) return null;
  return (
    <section aria-label={title} className="mt-6" onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }} onTouchStart={() => { paused.current = true; }} onTouchEnd={() => { window.setTimeout(() => { paused.current = false; }, 2500); }}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold sm:text-xl">{t(title)}</h2>
        <span className="hidden gap-2 md:flex">
          <button type="button" aria-label={`Previous ${title}`} onClick={() => step(-1)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[var(--green)] transition hover:bg-[#EAF3EC]"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" aria-label={`Next ${title}`} onClick={() => step(1)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[var(--green)] transition hover:bg-[#EAF3EC]"><ArrowRight className="h-4 w-4" /></button>
        </span>
      </div>
      <div ref={ref} className="no-scrollbar-row flex snap-x gap-3 overflow-x-auto pb-2">
        {items.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23.5%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* Home All Products loads in batches so the page stays light (owner,
   2026-12-13): first 30 products on mobile, first 50 on PC (the md
   breakpoint the rest of the site uses), and each Load More click
   reveals one more batch of the same size until everything is shown. */
const homeBatchSize = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches ? 50 : 30;

/* Home is its own page (category icons + hero + all products — there is
   no separate Shop/All Products page, since Home already shows them all).
   Every section — a category, Deals & Offers, search results — is a
   separate page of its own: clicking a category anywhere navigates to
   that category's page instead of filtering the page you are on. */
function CatalogView({
  variant,
  presetCategory,
  dealsOnly = false,
  presetQuery,
}: {
  variant: "home" | "page";
  presetCategory?: string;
  dealsOnly?: boolean;
  presetQuery?: string;
}) {
  const { products, navigate, t } = useStore();
  const isHome = variant === "home";
  /* The category belongs to the page itself, not to a filter: a category
     page always shows only its own category. */
  const category = presetCategory ?? "All";
  const goToCategory = (c: string) => {
    if (c === category && !dealsOnly && !presetQuery) return;
    navigate({ name: "category", category: c });
  };
  const [price, setPrice] = useState("all");
  const [color, setColor] = useState("all");
  const [offer, setOffer] = useState("all");
  const [brand, setBrand] = useState("all");
  /* Home only: how many products are revealed so far, and where the
     latest batch started (those cards stagger in). Other pages always
     show their whole list. Changing a filter starts Home over from
     the first batch. */
  const [visibleCount, setVisibleCount] = useState(homeBatchSize);
  const [batchStart, setBatchStart] = useState(0);
  const loadMoreRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setVisibleCount(homeBatchSize());
    setBatchStart(0);
  }, [price, color, offer, brand]);
  const loadMore = () => {
    setBatchStart(visibleCount);
    setVisibleCount((count) => count + homeBatchSize());
    /* The button gives a happy squash-and-stretch settle as the new
       batch opens beneath it. */
    const btn = loadMoreRef.current;
    if (btn && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      btn.animate(
        [
          { transform: "scale(1, 1)" },
          { transform: "scale(1.06, 0.88)", offset: 0.35 },
          { transform: "scale(0.97, 1.05)", offset: 0.65 },
          { transform: "scale(1, 1)" },
        ],
        { duration: 480, easing: "cubic-bezier(0.34, 1.4, 0.64, 1)" },
      );
    }
  };

  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.category))], [products]);
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))], [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (dealsOnly) list = list.filter((p) => p.oldPrice !== null);
    if (presetQuery) {
      const q = presetQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      );
    }
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (price === "under100") list = list.filter((p) => p.price < 100);
    if (price === "100-300") list = list.filter((p) => p.price >= 100 && p.price <= 300);
    if (price === "300-600") list = list.filter((p) => p.price > 300 && p.price <= 600);
    if (price === "above600") list = list.filter((p) => p.price > 600);
    if (color !== "all") list = list.filter((p) => PRODUCT_COLORS[p.imageKey] === color);
    if (offer === "discount") list = list.filter((p) => p.oldPrice !== null);
    if (offer === "bestseller") list = list.filter((p) => p.badge === "Best Seller");
    if (brand !== "all") list = list.filter((p) => p.brand === brand);
    return list;
  }, [products, category, price, color, offer, brand, dealsOnly, presetQuery]);

  const visibleProducts = isHome ? filtered.slice(0, visibleCount) : filtered;
  const hasMore = isHome && visibleProducts.length < filtered.length;

  /* Preload the photos that come next — on Home the next Load More
     batch, on a section page the cards below the first screenful —
     in idle time, so Load More and scrolling reveal complete cards
     instantly (well under a second) with no image wait. */
  const upcomingImageUrls = useMemo(() => {
    const upcoming = isHome
      ? filtered.slice(visibleCount, visibleCount + homeBatchSize())
      : filtered.slice(8, 40);
    return upcoming.map((p) => IMAGES[p.imageKey]);
  }, [isHome, filtered, visibleCount]);
  useEffect(() => {
    if (upcomingImageUrls.length === 0) return;
    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(() => preloadImageUrls(upcomingImageUrls), {
        timeout: 1200,
      });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = window.setTimeout(() => preloadImageUrls(upcomingImageUrls), 250);
    return () => window.clearTimeout(timer);
  }, [upcomingImageUrls]);

  const pageTitle = presetQuery
    ? `Results for “${presetQuery}”`
    : dealsOnly
      ? "Deals & Offers"
      : category === "All"
        ? "All Products"
        : category;
  const pageSubtitle = presetQuery
    ? "Matching products from across Daliya"
    : dealsOnly
      ? "Discounted prices, while stock lasts"
      : category === "All"
        ? "Everything fresh at Daliya, in one place"
        : `Fresh ${category.toLowerCase()} from Daliya`;
  const bannerImgKey =
    category !== "All" ? products.find((p) => p.category === category)?.imageKey : undefined;
  const bannerImg = bannerImgKey ? IMAGES[bannerImgKey] : heroMarketImg;

  return (
    <div className={isHome ? undefined : "fade-up"}>
      {isHome ? (
        <div className="flex flex-col">
          {/* Category row — square icons, no "All Categories".
              Mobile: above the hero, fixed 4×2 grid, every category visible
              at once, no scrolling. PC: below the hero instead, in one
              8-column row spanning the hero's full width — the tiles
              themselves grow to fill it with only a small gap between
              them (owner, 2026-12-13).
              Clicking one opens that category's own page. */}
          <section aria-label="Browse by category" className="order-1 mt-3 grid grid-cols-4 justify-items-center gap-3 pb-1 md:order-2 md:mt-8 md:grid-cols-8 md:justify-items-stretch md:gap-3 lg:gap-4">
            {categories
              .filter((c) => c !== "All")
              .map((c) => {
                const imgKey = products.find((p) => p.category === c)?.imageKey;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => goToCategory(c)}
                    className="flex w-16 shrink-0 flex-col items-center gap-1.5 md:w-full md:gap-2.5"
                    aria-label={`Open the ${c} page`}
                  >
                    <span className="block h-14 w-14 overflow-hidden rounded-lg bg-white shadow-[0_1px_3px_rgba(20,35,27,0.08)] transition hover:ring-2 hover:ring-[var(--orange)] md:aspect-square md:h-auto md:w-full">
                      {imgKey && IMAGES[imgKey] ? (
                        <img src={IMAGES[imgKey]} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center text-[var(--green)]"><Leaf className="h-6 w-6" /></span>
                      )}
                    </span>
                    <span className="text-center text-[11px] font-medium leading-tight text-[var(--text)] md:text-[13px] lg:text-sm">
                      {t(c)}
                    </span>
                  </button>
                );
              })}
          </section>

          {/* Hero — designed Daliya banners sliding, no dots.
              First on PC, second (below the categories) on mobile. */}
          <div className="order-2 md:order-1">
            <HeroSlider />
          </div>
        </div>
      ) : (
        <>
          {/* Section page header: breadcrumb back home, then this section's
              own banner — no hero slider, no homepage category row. */}
          <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-1.5 text-sm">
            <button
              type="button"
              onClick={() => navigate({ name: "home" })}
              className="flex items-center gap-1 font-medium text-[var(--dim)] hover:text-[var(--orange-deep)]"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </button>
            <span aria-hidden="true" className="text-[var(--dim)]">/</span>
            <span aria-current="page" className="truncate font-semibold text-[var(--orange-deep)]">
              {pageTitle}
            </span>
          </nav>
          {/* Category pages have no banner — just the category name and
              its product cards below. Other section pages keep theirs. */}
          {!presetCategory && (
          <section
            aria-label={pageTitle}
            className="relative mt-3 overflow-hidden rounded-lg bg-[var(--green)]"
          >
            {bannerImg && (
              <img
                src={bannerImg}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[rgba(6,46,32,0.92)] via-[rgba(6,46,32,0.72)] to-[rgba(6,46,32,0.25)]"
            />
            <div className="relative px-5 py-6 text-white sm:px-7 sm:py-8">
              <h1 className="flex items-center gap-2.5 text-2xl font-bold leading-tight sm:text-3xl">
                {dealsOnly && <BadgePercent className="h-7 w-7 shrink-0 text-[var(--yellow)]" />}
                {presetQuery && <Search className="h-6 w-6 shrink-0 text-[var(--yellow)]" />}
                {pageTitle}
              </h1>
              <p className="mt-2.5 text-sm text-white/85">{pageSubtitle}</p>
            </div>
          </section>
          )}
        </>
      )}

      {isHome && (
        <>
          <ProductRow title="Honey" match={(p) => /honey/i.test(p.name)} />
          <ProductRow title="Chips" match={(p) => /chips/i.test(p.name)} />
          <ProductRow title="Oil & Ghee" match={(p) => /oil|ghee/i.test(p.name)} />
        </>
      )}
      <div id="daliya-products" className="mt-4 flex scroll-mt-32 items-center justify-between gap-3">
        <h2 className="text-lg font-bold sm:text-xl">
          {isHome ? t("All Products") : t(pageTitle)}
        </h2>
      </div>

      {/* Filter row — custom styled dropdowns in Daliya's design language */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {/* No category filter here — every category lives in the sidebar */}
        <FilterDropdown
          ariaLabel="Price"
          className="hidden sm:block"
          value={price}
          onChange={setPrice}
          options={[
            { value: "all", label: "Price" },
            { value: "under100", label: "Under ৳100" },
            { value: "100-300", label: "৳100 – ৳300" },
            { value: "300-600", label: "৳300 – ৳600" },
            { value: "above600", label: "Above ৳600" },
          ]}
        />
        <FilterDropdown
          ariaLabel="Color"
          className="hidden lg:block"
          value={color}
          onChange={setColor}
          options={[{ value: "all", label: "Color" }, ...COLOR_OPTIONS.map((c) => ({ value: c, label: c }))]}
        />
        <FilterDropdown
          ariaLabel="Offer"
          className="hidden sm:block"
          value={offer}
          onChange={setOffer}
          options={[
            { value: "all", label: "Offer" },
            { value: "discount", label: "On Discount" },
            { value: "bestseller", label: "Best Seller" },
          ]}
        />
        <FilterDropdown
          ariaLabel="Brands"
          className="hidden lg:block"
          value={brand}
          onChange={setBrand}
          options={[{ value: "all", label: "Brands" }, ...brands.map((b) => ({ value: b, label: b }))]}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
          <Leaf className="mx-auto h-10 w-10 text-[var(--dim)]" />
          <p className="mt-3 font-semibold">No products match your filters</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {presetQuery
              ? "Try a different search, or browse all products."
              : "Clear the filters to see everything on this page."}
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-[var(--green)] px-6 py-2.5 text-sm font-semibold text-white"
            onClick={() => {
              if (presetQuery) {
                navigate({ name: "home" });
                return;
              }
              setPrice("all"); setColor("all"); setOffer("all"); setBrand("all");
            }}
          >
            {presetQuery ? "View All Products" : "Clear Filters"}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {visibleProducts.map((p, i) =>
              isHome ? (
                /* Home cards sit in a wrapper so each newly revealed
                   batch can rise in with a staggered wave; the card
                   itself (and its fly-to-cart clone) is untouched. */
                <div
                  key={p.id}
                  className={i >= batchStart ? "batch-card batch-card-in h-full" : "batch-card h-full"}
                  style={
                    i >= batchStart
                      ? { animationDelay: `${((i - batchStart) % 10) * 25}ms` }
                      : undefined
                  }
                >
                  {/* First screenful and every newly revealed batch load
                      eagerly (their photos were preloaded), so cards
                      appear complete the moment they are shown. */}
                  <ProductCard product={p} eager={i < 8 || (batchStart > 0 && i >= batchStart)} />
                </div>
              ) : (
                <ProductCard key={p.id} product={p} eager={i < 8} />
              ),
            )}
          </div>
          {hasMore && (
            <div className="flex justify-center pb-8 pt-1">
              <button
                ref={loadMoreRef}
                type="button"
                onClick={loadMore}
                onPointerEnter={() => preloadImageUrls(upcomingImageUrls)}
                onFocus={() => preloadImageUrls(upcomingImageUrls)}
                aria-label="Load more products"
                className="load-more-btn group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-[var(--green)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(10,61,44,0.28)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(249,115,22,0.38)] active:scale-[0.96] motion-reduce:transition-none md:gap-3 md:px-8 md:py-3.5 md:text-[15px]"
              >
                <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-md bg-[var(--orange)] transition-colors duration-300 group-hover:bg-white md:h-7 md:w-7">
                  <ChevronDown className="load-more-chevron h-4 w-4 text-white transition-colors duration-300 group-hover:text-[var(--orange-deep)] md:h-[18px] md:w-[18px]" />
                </span>
                <span className="relative z-10 tracking-wide">{t("Load More")}</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ------------------------------- product page ------------------------------ */

function ProductView({ slug }: { slug: string }) {
  const { products, navigate, wishlistIds, toggleWish, setQty, cartQty, showToast, flyToCart, t, pn, lang } = useStore();
  const imageRef = useRef<HTMLDivElement | null>(null);
  const product = products.find((p) => p.slug === slug);
  const [justAdded, setJustAdded] = useState(false);
  const [qtySel, setQtySel] = useState(1);
  /* A different product starts fresh: quantity back to 1. */
  useEffect(() => {
    setJustAdded(false);
    setQtySel(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <p className="font-semibold">Product not found</p>
        <button type="button" className="mt-4 rounded-lg bg-[var(--green)] px-6 py-2.5 text-sm font-semibold text-white" onClick={() => navigate({ name: "home" })}>
          Back to Home
        </button>
      </div>
    );
  }
  const img = IMAGES[product.imageKey];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWishlist = wishlistIds.includes(product.id);
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  /* Quantity = how many to take now. It can never push the cart past
     the available stock, so the selector caps at what is left. */
  const inCart = cartQty(product.id);
  const maxSelectable = Math.max(0, product.stock - inCart);
  const canBuy = maxSelectable > 0;
  const qty = canBuy ? Math.min(Math.max(qtySel, 1), maxSelectable) : 0;

  const addToCart = () => {
    if (!canBuy) return;
    flyToCart(imageRef.current);
    setQty(product, inCart + qty);
    setJustAdded(true);
    showToast(`Added ${qty} × ${product.name} to your cart.`);
    window.setTimeout(() => setJustAdded(false), 2200);
  };
  const buyNow = () => {
    if (!canBuy) return;
    setQty(product, inCart + qty);
    navigate({ name: "cart" });
  };

  return (
    <div className="fade-up pt-4">
      <button type="button" onClick={() => navigate({ name: "home" })} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-[var(--dim)] hover:text-[var(--text)]">
        <ArrowLeft className="h-4 w-4" /> All products
      </button>
      <div className="grid gap-6 md:grid-cols-2">
        <div ref={imageRef} className="relative overflow-hidden rounded-lg bg-white">
          {img && (
            <img
              src={img}
              alt={product.name}
              decoding="async"
              fetchPriority="high"
              className="aspect-square w-full bg-white object-contain p-[6%]"
            />
          )}
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-md px-2.5 py-1 text-xs font-semibold text-white" style={{ backgroundColor: product.badgeColor ?? "#F97316" }}>
              {product.badge}
            </span>
          )}
        </div>
        <div className="rounded-lg bg-white p-5 sm:p-7">
          <h1 className="text-2xl font-bold leading-snug">{pn(product.name)}</h1>
          <p className="mt-1.5 text-xs text-[var(--dim)]">
            {wl(product.weightLabel, lang)} · {product.stock > 0 ? t("In Stock") : t("Out of stock")}
          </p>
          <div className="mt-3 flex items-end gap-2.5">
            <p className="text-[22px] font-bold leading-none text-[var(--orange)]">{taka(product.price)}</p>
            {product.oldPrice && (
              <>
                <p className="text-sm leading-none text-[var(--dim)] line-through">{taka(product.oldPrice)}</p>
                <span className="rounded-md bg-[var(--orange-soft)] px-2 py-0.5 text-[11px] font-bold leading-tight text-[var(--orange-deep)]">{t("Save")} {lang === "bn" ? bnNum(discount) : discount}%</span>
              </>
            )}
          </div>

          {/* Quantity selector, with the wishlist (save) icon on the
              right of the same line */}
          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--dim)]">{t("Quantity")}</p>
              <div className={`flex h-11 items-stretch overflow-hidden rounded-lg border bg-white ${canBuy ? "border-[var(--border)]" : "border-[var(--border)] opacity-50"}`}>
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={!canBuy || qty <= 1}
                  onClick={() => setQtySel(Math.max(1, qty - 1))}
                  className="flex w-10 items-center justify-center text-[var(--orange-deep)] transition hover:bg-[var(--orange-soft)] active:scale-95 disabled:opacity-35 disabled:hover:bg-transparent"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  {...FIELDS.setCartItem.qty}
                  aria-label="Quantity"
                  disabled={!canBuy}
                  value={canBuy ? (qtySel === 0 ? "" : qty) : 0}
                  onChange={(e) => {
                    const v = e.target.valueAsNumber;
                    setQtySel(Number.isNaN(v) ? 0 : Math.min(Math.max(Math.floor(v), 0), maxSelectable));
                  }}
                  onBlur={() => setQtySel(qty)}
                  onFocus={(e) => e.target.select()}
                  className="w-12 border-x border-[var(--border)] bg-transparent text-center text-[15px] font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={!canBuy || qty >= maxSelectable}
                  onClick={() => setQtySel(Math.min(maxSelectable, qty + 1))}
                  className="flex w-10 items-center justify-center text-[var(--orange-deep)] transition hover:bg-[var(--orange-soft)] active:scale-95 disabled:opacity-35 disabled:hover:bg-transparent"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--dim)]">{t("Wishlist")}</p>
              <button
                type="button"
                onClick={() => toggleWish(product)}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={inWishlist}
                className={`flex h-11 w-11 items-center justify-center rounded-lg border transition active:scale-95 ${
                  inWishlist
                    ? "border-[var(--green)] bg-[#EAF3EC] text-[var(--green)]"
                    : "border-[var(--border)] bg-white text-[var(--dim)] hover:border-[var(--green)] hover:text-[var(--green)]"
                }`}
              >
                <Bookmark className={`h-5 w-5 ${inWishlist ? "fill-[var(--green)]" : ""}`} />
              </button>
            </div>
          </div>
          {/* Add to Cart + Buy Now on the line below */}
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              disabled={!canBuy}
              onClick={addToCart}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg border-2 py-3 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${
                justAdded
                  ? "border-[var(--green)] bg-[#EAF3EC] text-[var(--green)]"
                  : "border-[var(--green)] bg-white text-[var(--green)] hover:bg-[#EAF3EC]"
              }`}
            >
              {justAdded ? <Check className="h-4 w-4" /> : <ShoppingBasket className="h-4 w-4" />}
              {justAdded ? t("Add to Cart") : t("Add to Cart")}
            </button>
            <button
              type="button"
              disabled={!canBuy}
              onClick={buyNow}
              className="flex-1 rounded-lg bg-[var(--green)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--green-bright)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("Buy Now")}
            </button>
          </div>

          <div className="mt-6 border-t border-[var(--orange-line)] pt-5">
            <p className="text-sm leading-relaxed text-[var(--dim)]">{product.description}</p>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold">{t("Related Products")}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ------------------------------ cart & checkout ---------------------------- */

function OrderSummary({ subtotal }: { subtotal: number }) {
  const { t } = useStore();
  const fee = subtotal === 0 || subtotal >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
  const remaining = FREE_DELIVERY - subtotal;
  return (
    <div className="rounded-lg bg-white p-5">
      <h3 className="font-bold">{t("Order Summary")}</h3>
      {subtotal > 0 && subtotal < FREE_DELIVERY && (
        <p className="mt-3 rounded-lg bg-[var(--orange-soft)] px-3 py-2 text-[13px] font-medium text-[var(--orange-deep)]">
          Add {taka(remaining)} more to get FREE delivery
        </p>
      )}
      {subtotal >= FREE_DELIVERY && (
        <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-[#EAF3EC] px-3 py-2 text-[13px] font-medium text-[var(--green)]">
          <Check className="h-4 w-4" /> You unlocked FREE delivery
        </p>
      )}
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between"><dt className="text-[var(--dim)]">{t("Subtotal")}</dt><dd className="font-semibold">{taka(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-[var(--dim)]">{t("Delivery Fee")}</dt><dd className="font-semibold">{fee === 0 ? t("Free") : taka(fee)}</dd></div>
        <div className="flex justify-between border-t border-[var(--orange-line)] pt-3 text-base"><dt className="font-bold">{t("Total")}</dt><dd className="font-bold text-[var(--orange)]">{taka(subtotal + fee)}</dd></div>
      </dl>
    </div>
  );
}

function CartView() {
  const { cartLines, setQty, navigate, t, pn } = useStore();
  const subtotal = cartLines.reduce((s, l) => s + l.product.price * l.qty, 0);
  if (cartLines.length === 0) {
    return (
      <div className="fade-up mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <ShoppingBasket className="mx-auto h-12 w-12 text-[var(--dim)]" />
        <h1 className="mt-4 text-xl font-bold">{t("Your cart is empty")}</h1>
        <p className="mt-1 text-sm text-[var(--dim)]">Add some fresh groceries and they will show up here.</p>
        <button type="button" className="mt-5 rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "home" })}>
          Start Shopping
        </button>
      </div>
    );
  }
  return (
    <div className="fade-up pt-4">
      <h1 className="text-xl font-bold sm:text-2xl">{t("Shopping Cart")}</h1>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-3">
          {cartLines.map((line) => (
            <li key={line.product.id} className="flex gap-3 rounded-lg bg-white p-3 sm:gap-4 sm:p-4">
              <button type="button" onClick={() => navigate({ name: "product", slug: line.product.slug })} className="shrink-0">
                <img src={IMAGES[line.product.imageKey]} alt={pn(line.product.name)} className="h-20 w-20 rounded-lg object-cover sm:h-24 sm:w-24" />
              </button>
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{pn(line.product.name)}</h3>
                <p className="mt-0.5 text-xs text-[var(--dim)]">{line.product.weightLabel} · {taka(line.product.price)}</p>
                <div className="mt-2 flex items-center justify-between">
                  <QtyStepper product={line.product} small />
                  <p className="font-bold text-[var(--orange)]">{taka(line.product.price * line.qty)}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${pn(line.product.name)} from cart`}
                className="self-start rounded-lg p-1.5 text-[var(--dim)] hover:text-[var(--sale)]"
                onClick={() => setQty(line.product, 0)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="space-y-3">
          <OrderSummary subtotal={subtotal} />
          <button
            type="button"
            className="w-full rounded-lg bg-[var(--green)] py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--green-bright)]"
            onClick={() => navigate({ name: "checkout" })}
          >
            Proceed to Checkout
          </button>
          <button type="button" className="w-full py-1 text-sm font-medium text-[var(--dim)]" onClick={() => navigate({ name: "home" })}>
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckoutView() {
  const queryClient = useQueryClient();
  const { cartLines, user, token, guestKey, navigate, showToast, t, pn } = useStore();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [city, setCity] = useState("Dhaka");
  const [payment, setPayment] = useState<"Cash on Delivery" | "bKash">("Cash on Delivery");
  const [error, setError] = useState("");
  const subtotal = cartLines.reduce((s, l) => s + l.product.price * l.qty, 0);

  const place = useMutation({
    mutationFn: async () =>
      await api.placeOrder({ token, guestKey, name: name.trim(), phone: phone.trim(), address: address.trim(), city: city.trim(), paymentMethod: payment }),
    onError: (e) => setError(e.message),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      showToast("Order placed successfully!");
      navigate({ name: "orderDetail", id: data.order.id, justPlaced: true });
    },
  });

  if (cartLines.length === 0) {
    return (
      <div className="fade-up mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <h1 className="text-xl font-bold">Nothing to check out</h1>
        <p className="mt-1 text-sm text-[var(--dim)]">Your cart is empty. Add something fresh first.</p>
        <button type="button" className="mt-5 rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "home" })}>
          Browse Products
        </button>
      </div>
    );
  }

  const inputCls = "w-full rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--green-bright)]";
  const labelCls = "mb-1.5 block text-[13px] font-semibold";

  return (
    <div className="fade-up pt-4">
      <h1 className="text-xl font-bold sm:text-2xl">{t("Checkout")}</h1>
      <form
        className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]"
        onSubmit={(e) => {
          e.preventDefault();
          setError("");
          if (name.trim().length < 2) return setError("Please enter your full name.");
          if (phone.trim().length < 6) return setError("Please enter a valid phone number.");
          if (address.trim().length < 8) return setError("Please enter your full delivery address.");
          place.mutate();
        }}
      >
        <div className="space-y-4">
          <section className="rounded-lg bg-white p-5">
            <h2 className="mb-4 flex items-center gap-2 font-bold"><MapPin className="h-5 w-5 text-[var(--green)]" /> Delivery Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="co-name" className={labelCls}>{t("Full Name")}</label>
                <input id="co-name" {...FIELDS.placeOrder.name} className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="co-phone" className={labelCls}>{t("Phone Number")}</label>
                <input id="co-phone" {...FIELDS.placeOrder.phone} className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="co-address" className={labelCls}>{t("Delivery Address")}</label>
                <input id="co-address" {...FIELDS.placeOrder.address} className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, Road, Area" />
              </div>
              <div>
                <label htmlFor="co-city" className={labelCls}>City</label>
                <input id="co-city" {...FIELDS.placeOrder.city} className={inputCls} value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
            </div>
          </section>
          <section className="rounded-lg bg-white p-5">
            <h2 className="mb-4 flex items-center gap-2 font-bold"><CreditCard className="h-5 w-5 text-[var(--green)]" /> Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  { value: "Cash on Delivery", title: "Cash on Delivery", text: "Pay the rider when your order arrives." },
                  { value: "bKash", title: "bKash", text: "Pay the rider via bKash on delivery." },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.value}
                  className={`cursor-pointer rounded-lg border p-4 ${payment === opt.value ? "border-[var(--orange)] bg-[var(--orange-soft)]" : "border-[var(--border)]"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="sr-only"
                    checked={payment === opt.value}
                    onChange={() => setPayment(opt.value)}
                  />
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <span className={`flex h-4 w-4 items-center justify-center rounded-lg border ${payment === opt.value ? "border-[var(--orange)]" : "border-[var(--dim)]"}`}>
                      {payment === opt.value && <span className="h-2 w-2 rounded-lg bg-[var(--orange)]" />}
                    </span>
                    {opt.title}
                  </span>
                  <span className="mt-1 block text-[13px] text-[var(--dim)]">{opt.text}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
        <div className="space-y-3">
          <div className="rounded-lg bg-white p-5">
            <h3 className="mb-3 font-bold">Your Items ({cartLines.reduce((s, l) => s + l.qty, 0)})</h3>
            <ul className="space-y-2.5">
              {cartLines.map((l) => (
                <li key={l.product.id} className="flex items-center gap-3 text-sm">
                  <img src={IMAGES[l.product.imageKey]} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1 truncate">{pn(l.product.name)} <span className="text-[var(--dim)]">× {l.qty}</span></span>
                  <span className="font-bold text-[var(--orange)]">{taka(l.product.price * l.qty)}</span>
                </li>
              ))}
            </ul>
          </div>
          <OrderSummary subtotal={subtotal} />
          {error && <p role="alert" className="rounded-lg bg-[#FDECEA] px-4 py-2.5 text-sm font-medium text-[var(--sale)]">{error}</p>}
          <button type="submit" disabled={place.isPending} className="w-full rounded-lg bg-[var(--yellow)] py-3.5 text-sm font-bold text-[var(--yellow-ink)] transition hover:brightness-95 disabled:opacity-50">
            {place.isPending ? "Placing order…" : `Place Order · ${taka(subtotal + (subtotal >= FREE_DELIVERY ? 0 : DELIVERY_FEE))}`}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------------------------- auth ----------------------------------- */

/* Normal login/sign-up (owner, 2026-12-15 night): phone + name +
   password, replacing Google login, in the same modal-over-blur
   container with the site green/orange design. */
function AuthView({ mode, onDone }: { mode: "login" | "register"; onDone?: () => void }) {
  const { t, setToken, guestKey, showToast } = useStore();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"login" | "register">(mode);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputCls = "daliya-input w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm font-medium outline-none placeholder:text-[var(--dim)]";
  const labelCls = "mb-1.5 block text-[13px] font-semibold";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (tab === "register" && !name.trim()) return setError(t("Please enter your name."));
    if (!phone.trim()) return setError(t("Please enter a valid Bangladeshi phone number."));
    if (password.length < 6) return setError(t("Password must be at least 6 characters."));
    setBusy(true);
    try {
      const r = tab === "register"
        ? await api.register({ name: name.trim(), phone: phone.trim(), password })
        : await api.login({ phone: phone.trim(), password });
      setToken(r.token);
      try { await api.mergeGuestCart({ token: r.token, guestKey }); } catch { /* cart merge is best-effort */ }
      queryClient.invalidateQueries();
      showToast(`Welcome, ${r.user.name.split(" ")[0]}!`);
      onDone?.();
    } catch (err) {
      setError(err instanceof Error ? t(err.message) : t("Login is unavailable right now. Please try again soon."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-2xl sm:p-8">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#EAF3EC] text-[var(--green)]">
        <Lock className="h-6 w-6" />
      </span>
      <h1 className="mt-4 text-center text-xl font-bold">{t("Welcome to Daliya")}</h1>
      <p className="mt-1 text-center text-sm text-[var(--dim)]">
        {t("Log in with your phone number to order faster and track your deliveries.")}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-[#F4F6F1] p-1" role="tablist">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={tab === m}
            onClick={() => { setTab(m); setError(""); }}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${tab === m ? "bg-[var(--green)] text-white shadow-sm" : "text-[var(--dim)] hover:text-[var(--green)]"}`}
          >
            {m === "login" ? t("Log In") : t("Sign Up")}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="mt-5 space-y-4">
        {tab === "register" && (
          <div>
            <label htmlFor="auth-name" className={labelCls}>{t("Full Name")}</label>
            <input id="auth-name" autoComplete="name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder={t("Enter your name")} />
          </div>
        )}
        <div>
          <label htmlFor="auth-phone" className={labelCls}>{t("Phone Number")}</label>
          <input id="auth-phone" type="tel" inputMode="tel" autoComplete="tel" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" />
        </div>
        <div>
          <label htmlFor="auth-password" className={labelCls}>{t("Password")}</label>
          <input id="auth-password" type="password" autoComplete={tab === "register" ? "new-password" : "current-password"} className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("At least 6 characters")} />
        </div>
        {error && <p role="alert" className="rounded-lg bg-[#FDECEA] px-4 py-2.5 text-sm font-medium text-[var(--sale)]">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-[var(--green)] py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-50"
        >
          {busy ? t("Please wait…") : tab === "login" ? t("Log In") : t("Create Account")}
        </button>
      </form>
      <p className="mt-5 text-center text-xs text-[var(--dim)]">
        {t("Your wishlist, cart and orders stay saved to your account.")}
      </p>
    </div>
  );
}

/* --------------------------- account & orders ------------------------------ */

function AccountView() {
  const queryClient = useQueryClient();
  const { user, token, navigate, setToken, showToast, t } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone);
      setAddress(user.address);
    }
  }, [user]);

  const save = useMutation({
    mutationFn: async () => await api.updateProfile({ token, name: name.trim(), phone: phone.trim(), address: address.trim() }),
    onError: (e) => setError(e.message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
      showToast("Profile saved.");
    },
  });
  const logout = useMutation({
    mutationFn: async () => { await api.logout({ token }); },
    onError: () => {},
    onSuccess: () => {
      setToken("");
      queryClient.invalidateQueries();
      navigate({ name: "home" });
    },
  });

  if (!user) {
    return (
      <div className="fade-up mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <UserIcon className="mx-auto h-12 w-12 text-[var(--dim)]" />
        <h1 className="mt-4 text-xl font-bold">{t("You are browsing as a guest")}</h1>
        <p className="mt-1 text-sm text-[var(--dim)]">Log in to manage your profile, wishlist and saved addresses.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" className="rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "login" })}>{t("Log In")}</button>
          <button type="button" className="rounded-lg border border-[var(--border)] px-6 py-3 text-sm font-semibold" onClick={() => navigate({ name: "orders" })}>{t("View My Orders")}</button>
        </div>
      </div>
    );
  }

  const inputCls = "daliya-input w-full rounded-lg border border-white/40 bg-white px-4 py-2.5 text-sm font-medium text-[#F97316] outline-none placeholder:text-[#F97316]/60";
  const labelCls = "mb-1.5 block text-[13px] font-semibold text-white";
  const menuBtn = "flex w-full items-center gap-3 rounded-lg bg-white p-4 text-left font-medium hover:shadow";

  return (
    <div className="fade-up pt-4">
      <div className="flex items-center gap-4">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="h-14 w-14 rounded-lg object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#F97316] text-xl font-bold text-white">
            {user.name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div>
          <h1 className="text-xl font-bold">{user.name}</h1>
          {user.phone ? <p className="flex items-center gap-1.5 text-sm text-[var(--dim)]"><Phone className="h-4 w-4" /> {user.phone}</p> : user.email ? <p className="flex items-center gap-1.5 text-sm text-[var(--dim)]"><Mail className="h-4 w-4" /> {user.email}</p> : null}
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]">
        <form
          className="rounded-lg bg-[var(--green)] p-5 text-white shadow-lg sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setError("");
            if (name.trim().length < 2) return setError("Please enter your full name.");
            if (phone.trim().length < 6) return setError("Please enter a valid phone number.");
            save.mutate();
          }}
        >
          <h2 className="mb-4 font-bold text-white">{t("Profile Details")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-name" className={labelCls}>{t("Full Name")}</label>
              <input id="pf-name" {...FIELDS.updateProfile.name} className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="pf-phone" className={labelCls}>{t("Phone Number")}</label>
              <input id="pf-phone" {...FIELDS.updateProfile.phone} className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-address" className={labelCls}>{t("Delivery Address")}</label>
              <input id="pf-address" {...FIELDS.updateProfile.address} className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t("House, Road, Area, Dhaka")} />
            </div>
          </div>
          {error && <p role="alert" className="mt-3 rounded-lg bg-[#FDECEA] px-4 py-2.5 text-sm font-medium text-[var(--sale)]">{error}</p>}
          <button type="submit" disabled={save.isPending} className="mt-5 rounded-lg bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50">
            {t("Save Changes")}
          </button>
        </form>
        <div className="space-y-3">
          <button type="button" className={menuBtn} onClick={() => navigate({ name: "orders" })}>
            <Package className="h-5 w-5 text-[var(--green)]" /> {t("My Orders")}
          </button>
          <button type="button" className={menuBtn} onClick={() => navigate({ name: "wishlist" })}>
            <Bookmark className="h-5 w-5 text-[var(--green)]" /> {t("My Wishlist")}
          </button>
          <button type="button" className={menuBtn} onClick={() => navigate({ name: "cart" })}>
            <ShoppingBasket className="h-5 w-5 text-[var(--green)]" /> {t("My Cart")}
          </button>
          <button type="button" className={`${menuBtn} text-[var(--sale)]`} onClick={() => logout.mutate()}>
            <LogOut className="h-5 w-5" /> {t("Log Out")}
          </button>
        </div>
      </div>
    </div>
  );
}

function useOrders() {
  const { token, guestKey } = useStore();
  return useQuery({
    queryKey: ["orders", token, guestKey],
    queryFn: () => api.listOrders({ token, guestKey }),
    staleTime: 30_000,
  });
}

function OrderCard({ order }: { order: Order }) {
  const { navigate } = useStore();
  return (
    <button
      type="button"
      onClick={() => navigate({ name: "orderDetail", id: order.id })}
      className="block w-full rounded-lg bg-white p-4 text-left transition hover:shadow-md sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">Order {order.orderNo}</p>
        <span className="rounded-lg bg-[#FFF7E0] px-3 py-1 text-xs font-semibold text-[#8A6D00]">{order.status}</span>
      </div>
      <p className="mt-1 text-[13px] text-[var(--dim)]">
        {new Date(order.createdAt).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })} · {order.items.reduce((s, i) => s + i.qty, 0)} items · {order.paymentMethod}
      </p>
      <div className="mt-3 flex items-center gap-2">
        {order.items.slice(0, 4).map((item, i) => (
          <img key={i} src={IMAGES[item.imageKey]} alt={item.name} className="h-11 w-11 rounded-lg object-cover" />
        ))}
        <span className="flex-1" />
        <span className="font-bold text-[var(--orange)]">{taka(order.total)}</span>
      </div>
    </button>
  );
}

function OrdersView() {
  const { navigate, t } = useStore();
  const ordersQuery = useOrders();
  const orders = ordersQuery.data?.orders ?? [];
  return (
    <div className="fade-up pt-4">
      <h1 className="text-xl font-bold sm:text-2xl">{t("My Orders")}</h1>
      {ordersQuery.isPending ? (
        <LogoSpinner label="Loading your orders" />
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-lg bg-white p-10 text-center">
          <Package className="mx-auto h-12 w-12 text-[var(--dim)]" />
          <p className="mt-3 font-semibold">No orders yet</p>
          <p className="mt-1 text-sm text-[var(--dim)]">When you place an order, it will appear here.</p>
          <button type="button" className="mt-5 rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "home" })}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3 pb-4">
          {orders.map((o) => (
            <OrderCard key={o.id} order={o} />
          ))}
        </div>
      )}
    </div>
  );
}

function OrderDetailView({ id, justPlaced }: { id: number; justPlaced?: boolean }) {
  const { navigate, t, pn } = useStore();
  const ordersQuery = useOrders();
  const order = ordersQuery.data?.orders.find((o) => o.id === id);
  if (ordersQuery.isPending) return <LogoSpinner label="Loading order" />;
  if (!order) {
    return (
      <div className="mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <p className="font-semibold">Order not found</p>
        <button type="button" className="mt-4 rounded-lg bg-[var(--green)] px-6 py-2.5 text-sm font-semibold text-white" onClick={() => navigate({ name: "orders" })}>
          Back to Orders
        </button>
      </div>
    );
  }
  return (
    <div className="fade-up pt-4">
      <button type="button" onClick={() => navigate({ name: "orders" })} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-[var(--dim)]">
        <ArrowLeft className="h-4 w-4" /> {t("My Orders")}
      </button>
      {justPlaced && (
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-[var(--green)] p-5 text-white">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--yellow)] text-[var(--yellow-ink)]">
            <Check className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold">Thank you! Your order is placed.</p>
            <p className="text-sm text-white/75">We will call {order.phone} to confirm. Expected delivery within 30 minutes in Dhaka.</p>
          </div>
        </div>
      )}
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <section className="rounded-lg bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-lg font-bold">Order {order.orderNo}</h1>
            <span className="rounded-lg bg-[#FFF7E0] px-3 py-1 text-xs font-semibold text-[#8A6D00]">{order.status}</span>
          </div>
          <p className="mt-1 text-[13px] text-[var(--dim)]">
            Placed {new Date(order.createdAt).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}
          </p>
          <ul className="mt-4 divide-y divide-[var(--border)]">
            {order.items.map((item, i) => (
              <li key={i} className="flex items-center gap-3 py-3">
                <img src={IMAGES[item.imageKey]} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-[var(--dim)]">{taka(item.price)} × {item.qty}</span>
                </span>
                <span className="text-sm font-bold text-[var(--orange)]">{taka(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-4">
          <OrderSummary subtotal={order.subtotal} />
          <section className="rounded-lg bg-white p-5 text-sm">
            <h3 className="mb-2 font-bold">{t("Delivery Details")}</h3>
            <p className="font-medium">{order.name}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[var(--dim)]"><Phone className="h-3.5 w-3.5" /> {order.phone}</p>
            <p className="mt-1 flex items-start gap-1.5 text-[var(--dim)]"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {order.address}, {order.city}</p>
            <p className="mt-2 flex items-center gap-1.5 text-[var(--dim)]"><CreditCard className="h-3.5 w-3.5" /> {order.paymentMethod}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- wishlist --------------------------------- */

function WishlistView() {
  const { products, wishlistIds, user, navigate, t } = useStore();
  const saved = products.filter((p) => wishlistIds.includes(p.id));
  if (!user) {
    return (
      <div className="fade-up mt-6 rounded-lg bg-white p-8 text-center sm:p-10">
        <Bookmark className="mx-auto h-12 w-12 text-[var(--dim)]" />
        <h1 className="mt-4 text-xl font-bold">{t("Log in to see your wishlist")}</h1>
        <p className="mt-1 text-sm text-[var(--dim)]">{t("Save products you love and find them here.")}</p>
        <button type="button" className="mt-5 rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "login" })}>
          Log In
        </button>
      </div>
    );
  }
  return (
    <div className="fade-up pt-4">
      <h1 className="text-xl font-bold sm:text-2xl">{t("My Wishlist")}</h1>
      {saved.length === 0 ? (
        <div className="mt-6 rounded-lg bg-white p-10 text-center">
          <Bookmark className="mx-auto h-12 w-12 text-[var(--dim)]" />
          <p className="mt-3 font-semibold">Nothing saved yet</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Tap the save icon on any product to keep it here.</p>
          <button type="button" className="mt-5 rounded-lg bg-[var(--green)] px-6 py-3 text-sm font-semibold text-white" onClick={() => navigate({ name: "home" })}>
            Browse Products
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

/* --------------------------------- info pages ------------------------------ */

function InfoView({ page }: { page: "help" | "delivery" | "about" }) {
  if (page === "delivery") {
    return (
      <div className="fade-up mx-auto max-w-3xl pt-4">
        <h1 className="text-xl font-bold sm:text-2xl">Delivery Information</h1>
        <div className="mt-4 space-y-3">
          {[
            { icon: Truck, title: "30-minute delivery in Dhaka", text: "Order now and get it delivered within 30 minutes across Dhaka city. We deliver every day from 8:00 AM to 11:30 PM." },
            { icon: BadgePercent, title: "Free delivery over ৳2,000", text: "Orders of ৳2,000 or more are delivered free. Below that, a flat ৳60 delivery fee applies — shown clearly before you place your order." },
            { icon: Leaf, title: "Packed fresh, delivered fresh", text: "Vegetables, fruits and meat are packed just before dispatch in insulated bags so everything arrives as fresh as it left." },
            { icon: MapPin, title: "Where we deliver", text: "We currently deliver across Dhaka, Bangladesh — including Mirpur, Uttara, Dhanmondi, Banani, Gulshan, Mohammadpur, Badda and nearby areas." },
          ].map(({ icon: Icon, title, text }) => (
            <section key={title} className="flex gap-4 rounded-lg bg-white p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--orange-soft)] text-[var(--orange-deep)]"><Icon className="h-5 w-5" /></span>
              <div>
                <h2 className="font-bold">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{text}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }
  if (page === "about") {
    return (
      <div className="fade-up mx-auto max-w-3xl pt-4">
        <h1 className="text-xl font-bold sm:text-2xl">About Daliya</h1>
        <div className="mt-4 overflow-hidden rounded-lg bg-white">
          <img src={aboutBasketImg} alt="A basket of fresh vegetables" className="h-56 w-full object-cover sm:h-72" />
          <div className="p-6">
            <p className="leading-relaxed text-[var(--dim)]">
              Daliya is a fresh grocery store for Bangladesh. We bring vegetables, fruits, rice, dairy, meat and
              everyday essentials from trusted local suppliers to your doorstep in Dhaka — fast, fresh and at a fair
              price in Taka.
            </p>
            <p className="mt-3 leading-relaxed text-[var(--dim)]">
              Every morning our team checks each item by hand before it is packed. If anything does not meet our
              freshness promise, it does not ship — and if you are ever unhappy with what arrives, we replace it or
              refund you.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["30 min", "Average delivery"],
                ["৳2,000", "Free delivery from"],
                ["100%", "Freshness checked"],
              ].map(([big, small]) => (
                <div key={small} className="rounded-lg bg-[#F4F6F1] p-4">
                  <p className="text-lg font-bold text-[var(--orange-deep)]">{big}</p>
                  <p className="mt-0.5 text-xs text-[var(--dim)]">{small}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  const faqs = [
    { q: "How fast is delivery?", a: "Within 30 minutes for most addresses inside Dhaka city, every day from 8:00 AM to 11:30 PM." },
    { q: "How much does delivery cost?", a: "Delivery is free on orders of ৳2,000 or more. Below that, a flat ৳60 fee applies." },
    { q: "How do I pay?", a: "Pay with cash when your order arrives, or pay the rider via bKash on delivery. No advance payment is needed." },
    { q: "What if something arrives damaged or not fresh?", a: "Contact us within 24 hours of delivery and we will replace the item or refund it — no questions asked." },
    { q: "Can I return an item?", a: "Yes. Unopened, non-perishable items can be returned within 7 days for a full refund." },
    { q: "Do I need an account to order?", a: "No — you can check out as a guest. An account makes checkout faster and lets you save a wishlist and track orders." },
  ];
  return (
    <div className="fade-up mx-auto max-w-3xl pt-4">
      <h1 className="text-xl font-bold sm:text-2xl">Help &amp; Support</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <section className="flex gap-3 rounded-lg bg-white p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--orange-soft)] text-[var(--orange-deep)]"><Phone className="h-5 w-5" /></span>
          <div>
            <h2 className="font-bold">Call us</h2>
            <p className="mt-1 text-sm text-[var(--dim)]">Our support team is available every day, 8:00 AM – 11:30 PM (Dhaka time). Use the phone number shown on your order confirmation.</p>
          </div>
        </section>
        <section className="flex gap-3 rounded-lg bg-white p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--orange-soft)] text-[var(--orange-deep)]"><Mail className="h-5 w-5" /></span>
          <div>
            <h2 className="font-bold">Email support</h2>
            <p className="mt-1 text-sm text-[var(--dim)]">Write to us any time about orders, returns or refunds and we will reply within one working day.</p>
          </div>
        </section>
      </div>
      <h2 className="mb-3 mt-6 text-lg font-bold">Frequently Asked Questions</h2>
      <div className="space-y-2.5 pb-4">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-lg bg-white px-5 py-4">
            <summary className="cursor-pointer list-none text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--dim)] transition group-open:rotate-180" />
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{f.a}</p>
          </details>
        ))}
      </div>
      <section className="mb-4 flex gap-3 rounded-lg bg-white p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--orange-soft)] text-[var(--orange-deep)]"><RotateCcw className="h-5 w-5" /></span>
        <div>
          <h2 className="font-bold">Returns &amp; Refunds</h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Fresh items that arrive damaged or below quality are replaced or refunded when reported within 24 hours.
            Unopened non-perishable items can be returned within 7 days. Refunds for bKash payments are sent back to
            the same bKash number; cash orders are refunded in cash on the return pickup.
          </p>
        </div>
      </section>
    </div>
  );
}
