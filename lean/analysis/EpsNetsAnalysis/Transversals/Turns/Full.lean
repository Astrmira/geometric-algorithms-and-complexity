module

public import EpsNetsAnalysis.Transversals.Turns.Orient
public import EpsNetsAnalysis.Transversals.Fan.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


open Service
variable {p q : I}

open PowerSlice Shallow
variable {N m B H : ℕ} {c : Design} {u : ℝ} {P₀ : I → Test m}


def load (b : ℕ) := tiles b*3*5*(b*b)*2

structure Controls (c : Design) (b n N B H : ℕ) (u : ℝ) : Prop where
  thick : Vander.Thick b n
  positive : 0 < b
  fit : Fit c n N (load b)
  cap : N < 2^c.L
  offset : 0 ≤ u
  overhead : (c.L:ℝ)+1 ≤ exp u
  fan : 0 < B
  reach : N ≤ B^H
  count : (H+1:ℝ)*B ≤ exp u

def subtotal (c : Design) (m b n H : ℕ) (u : ℝ) :=
  flatFee m c.L c.M (tiles b) u+Fan.pieceFee c m b n H (tiles b) u

def bill (c : Design) (m b n H : ℕ) (u : ℝ) := 4*subtotal c m b n H u

variable [Fintype I] [DecidableEq I]

theorem direct (f : Controls c b n N B H u) (dim : 4 ≤ m)
    (a : U.card ≤ N) (g : Vander.Spread U V c.D) (h : Vander.Spread U Y c.D) :
    Rate P₀ (TypeOf U V Y b) c.L c.M (tiles b) (subtotal c m b n H u*U.card) := by
  rw [subtotal,add_mul]
  exact (Service.flat dim (a.trans f.fit.labels) (zero_lt_one.trans_le (tiles_one b))
    f.offset f.overhead V Y).union
    (Fan.piece f.thick f.positive f.fit (tiles_one b) dim a f.offset f.overhead
      f.fan f.reach f.count g h)

theorem full (f : Controls c b n N B H u) (dim : 4 ≤ m)
    (a : U.card ≤ N) (g : Vander.Spread U V c.D) (h : Vander.Spread U Y c.D) :
    Rate P₀ (family U V Y b) c.L c.M 1 (bill c m b n H u*U.card) := by
  refine Rate.reduce (P:=P₀) (T:=orientations U V Y b) (h:=tiles b) ?_ one_pos
    (fun _ _ => classify)
  let A := subtotal c m b n H u*U.card
  rw [one_mul,show bill c m b n H u*U.card=A+A+(A+A) by unfold bill A;ring]
  exact ((direct f dim a g h).union (direct f dim a g h.reflect)).union
    ((direct f dim a g.reflect h).union (direct f dim a g.reflect h.reflect))

end
end EpsNets3D.Transversals.Turns
