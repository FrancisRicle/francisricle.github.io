{-# LANGUAGE LambdaCase #-}
{-# LANGUAGE OverloadedStrings #-}

module Main where

import Control.Monad (forM_)
import Miso
import qualified Miso.CSS as CSS
import qualified Miso.Html.Element as H
import qualified Miso.Html.Event as E
import qualified Miso.Html.Property as HP
import Miso.Lens
import qualified Miso.Svg as S
import qualified Miso.Svg.Property as SP

data Count = Inc | Dec
  deriving (Show, Eq)

main :: IO ()
main = startApp defaultEvents app

app :: App () ()
app = (component () noop view) {logLevel = DebugAll}
  where
    view :: () -> View () () () ()
    view _ =
      H.main_
        [HP.id_ "app", HP.role_ "main"]
        [ H.div_ [HP.className "container"] [H.h1_ [] ["Nos"], "us" +> counter],
          H.hr_ [],
          H.div_ [HP.className "container"] [H.h1_ [] ["Ellos"], "them" +> counter]
        ]

counter :: Component () () Int Count
counter = component 0 update view
  where
    update = \case
      Inc -> this %= min 30 . (+) 1
      Dec -> this %= max 0 . subtract 1
    view :: Int -> View () () Int Count
    view p =
      H.div_
        [HP.className "counter"]
        [ H.div_
            [CSS.style_ [CSS.borderTop "2px solid #e5e5e5"]]
            [ H.h2_ [] [if p <= 15 then "Malas" else "Buenas"],
              H.h1_ [] ["(", text $ ms p, ")"],
              H.div_
                [HP.className "board"]
                ( map
                    (`mountWithProps` points)
                    $ pointsCount p
                )
            ],
          H.div_
            [CSS.style_ [CSS.display "flex", CSS.justifyContent "space-around", CSS.alignItems "center"]]
            [ styledButton Inc ["+"],
              styledButton Dec ["-"]
            ]
        ]
    styledButton act =
      H.button_
        [ E.onClick act,
          HP.className "btn"
        ]
    pointsCount p = let l = [5 | _ <- [1 .. p `div` 5]] ++ [r | let r = p `mod` 5, r /= 0] in if p <= 15 then l else drop 3 l

points :: Component () Int () ()
points = component () noop view
  where
    view :: () -> View () Int () ()
    view _ = vprops $ \p ->
      S.svg_ [SP.viewBox_ "0 0 100 100", HP.width_ "100"] $
        (map (`mountWithProps` phosphore) . take p) cords
    cords =
      [ ((5, 90), (5, 5)),
        ((5, 5), (90, 5)),
        ((90, 5), (90, 90)),
        ((90, 90), (5, 90)),
        ((0, 90), (90, 0))
      ]

phosphore :: Component () ((Int, Int), (Int, Int)) () ()
phosphore = component () noop view
  where
    view :: () -> View () ((Int, Int), (Int, Int)) () ()
    view _ = vprops $ \((x1, y1), (x2, y2)) ->
      S.line_
        [ SP.stroke_ "#e5e5e5",
          SP.strokeWidth_ "5",
          SP.x1_
            (ms x1),
          SP.x2_ (ms x2),
          SP.y1_ (ms y1),
          SP.y2_ (ms y2)
        ]
