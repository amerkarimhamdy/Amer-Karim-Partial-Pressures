# Amer Karim — Partial Pressures of a Gas Mixture (الضغوط الجزئية لخليط غازات)

An Arabic gases page: the partial pressure of each gas in a mixture from its amount, the dry pressure of a gas collected over water, and the partial pressures that follow from the masses of two gases. Gas-Laws covers one gas and Raoult's page covers the vapour pressure of liquid mixtures; a mixture of gases with its mole fractions was the gap.

Live page: https://amerkarimhamdy.github.io/Amer-Karim-Partial-Pressures/

## What it does

**Card 1 — from the amounts.** With the amount of each gas in moles and the total pressure,

    x_i = n_i / Σn        p_i = x_i P

The page reports the total moles, and a table of every gas with its amount, its mole fraction and its partial pressure, so the student can add the partials back to the total and see it work.

**Card 2 — a gas collected over water.** The gas in the jar is saturated with water vapour, so

    p(dry gas) = P(total) − p(water vapour)

The page reports the dry gas pressure, which is the number that goes into the gas equation afterwards. It refuses a vapour pressure that is not below the total, because that reading cannot be right.

**Card 3 — from the masses.** Two gases with known masses and molar masses give

    n = m / M        x₁ = n₁ / (n₁ + n₂)        p₁ = x₁ P

The page reports both amounts, both mole fractions and both partial pressures.

## Refusals (all in Arabic)

- Fewer than two gases, a line that is not a single number, or an amount of zero or less.
- A total pressure, mass or molar mass of zero or less.
- A negative water vapour pressure, or one that is not below the total pressure.
- Anything that is not a number.

## Limits

- Every gas is treated as ideal, so the page is right at ordinary pressures and temperatures and wrong near a gas's critical point.
- Dalton's law is applied as written; the page does not correct for gas-phase non-ideality or for a gas that dissolves in the water it is collected over.
- The water vapour pressure is something you supply for the temperature you are working at. The page does not look it up and does not vary it with temperature.
- Volumes are not modelled. Card 1 works in moles, and the volume form (volume fraction equals mole fraction) only holds at the same temperature and pressure for every gas in the mixture.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
