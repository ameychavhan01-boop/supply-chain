// Every chain's dotted scene + the short "what you see" line under its name (keyed by chain id).
import chips from './chips.js';
import oil from './oil.js';
import power from './power.js';
import wires from './wires.js';
import banks from './banks.js';
import cars from './cars.js';
import pharma from './pharma.js';
import consumer from './consumer.js';
import machinery from './machinery.js';
import food from './food.js';
import construction from './construction.js';
import it from './it.js';
import steel from './steel.js';
import chem from './chem.js';
import cement from './cement.js';
import telecom from './telecom.js';
import transport from './transport.js';
import fert from './fert.js';
import defence from './defence.js';
import services from './services.js';
import textile from './textile.js';
import rare from './rare.js';
import ev from './ev.js';
import dc from './dc.js';
import rail from './rail.js';
import solar from './solar.js';
export default {
  chips: { build: chips, items: 'Silicon wafer · Chip factory · Chip · Data centre' },
  oil: { build: oil, items: 'Offshore rig · Oil tanker · Refinery' },
  power: { build: power, items: 'Power plant · Power lines · Homes' },
  wires: { build: wires, items: 'Copper · Cable layers · Cable drums · Power line' },
  banks: { build: banks, items: 'Vault · Market chart · Bank towers · Payments' },
  cars: { build: cars, items: 'Parts · Robot arms · Assembly line · Car' },
  pharma: { build: pharma, items: 'DNA · Molecules · Medicine plant · Hospital' },
  consumer: { build: consumer, items: 'Watches & jewellery · Shops · Deliveries · Homes' },
  machinery: { build: machinery, items: 'Gears · Machine tool · Crane · Turbine rotor' },
  food: { build: food, items: 'Farms · Grain silos · Food plant · Shops' },
  construction: { build: construction, items: 'Tower crane · New tower · Bridge · City' },
  it: { build: it, items: 'Cloud · Tech campus · Data · Clients worldwide' },
  steel: { build: steel, items: 'Iron ore · Blast furnace · Molten steel · Coils' },
  chem: { build: chem, items: 'Molecules · Columns · Storage spheres · Pipelines' },
  cement: { build: cement, items: 'Limestone · Kiln · Preheater · Silos' },
  telecom: { build: telecom, items: 'Fibre · Tower · Signals · Satellite' },
  transport: { build: transport, items: 'Ships · Port cranes · Freight trains · Planes' },
  fert: { build: fert, items: 'Gas · Fertiliser plant · Crop care · Farms' },
  defence: { build: defence, items: 'Radar · Radome · Aircraft · Navy' },
  services: { build: services, items: 'Office tower · Teams · India · Clients worldwide' },
  textile: { build: textile, items: 'Cotton · Spinning · Loom · Fabric' },
  rare: { build: rare, items: 'Mining · Refining · Magnets · Motors' },
  ev: { build: ev, items: 'Lithium · Battery cells · Pack · Electric car' },
  dc: { build: dc, items: 'Servers · Fibre · Cooling · AI chip' },
  rail: { build: rail, items: 'Tracks · Signals · Trains · Stations' },
  solar: { build: solar, items: 'Solar panels · Wind turbines · Inverters · Grid' }
};
