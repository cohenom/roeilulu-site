#!/bin/zsh
cd "${0:A:h}"
P="$(cat preamble.txt)"
g(){ out=$1; shift; [[ -s $out ]] && return; imgen -o $out -q medium "$@" >/dev/null 2>>gen.log || echo "FAIL $out" >>gen.log; }
g 02-leaves.png -s 1536x1024 -b transparent "$P

Scene: isolated cutout of trailing pothos vines with heart-shaped leaves hanging down from the very top edge of the frame, dense in the top-left and top-right corners and sparse in the middle, photographed sharply in warm light. Fully transparent background, nothing else in frame." &
g 03-bulbs.png -s 1024x1536 -b transparent "$P

Scene: isolated cutout of three bare vintage Edison filament bulbs glowing warm, hanging on long thin black fabric cords from the top edge at three different lengths, the lowest reaching the middle of the frame. Fully transparent background, no wall, nothing else." &
g 20-rim.png -s 1024x1024 -b transparent "$P

Scene: isolated cutout of a round vintage mirror rim only: a thick hand-hammered dark antique brass ring, perfectly circular, photographed exactly front-on and centered, filling the frame with a small margin. The inside of the ring and the outside are fully transparent. Only the brass ring is visible." &
wait
g 10-color.png -s 1024x1536 "$P

Scene: still life on a dark walnut salon station: a black tint bowl with creamy lightener, a flat tint brush resting across it, loose folded aluminium foils, one long lock of honey-blonde hair laid across the wood. Window light from the left. Portrait, subject centered with margin." &
g 11-scissors.png -s 1024x1536 "$P

Scene: macro close-up of professional Japanese hair-cutting shears, half open, catching a warm highlight, resting on a walnut station next to a fine black carbon comb and a few freshly cut strands of brown hair. Portrait." &
g 12-curl.png -s 1024x1536 "$P

Scene: a professional curling iron on a dark walnut station with one glossy loose curl of honey-blonde hair beside it, a faint wisp of steam, warm tungsten light. Portrait." &
wait
g 13-extensions.png -s 1024x1536 "$P

Scene: neat wefts of natural hair extensions in graduated shades from dark brown to honey blonde laid side by side on a concrete surface, with a wide-tooth comb. Overhead angle. Portrait." &
g 14-makeup.png -s 1024x1536 "$P

Scene: professional makeup brushes in a worn leather roll, an open neutral eyeshadow palette and a lipstick, on a dark walnut station, warm bulb light. Portrait." &
g 15-bridal.png -s 1024x1536 "$P

Scene: bridal hair accessories on dark walnut: fine pearl hairpins, a sprig of baby's breath, a folded length of ivory tulle veil, bobby pins in a small brass dish. Soft window light. Portrait." &
wait
echo BATCH_DONE >>gen.log
