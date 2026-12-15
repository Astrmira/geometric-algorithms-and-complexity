module

public import EpsNetsAnalysis.Transversals.Packet.Model
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Tower
noncomputable section
open scoped Classical
open Finset

open Real Packet Nav

variable {A B X L I J W V Z : Type} {k d n : ℕ} {s t p q ξ : ℝ} {r : Rates ξ}
  [Fintype X] [Fintype L] [Fintype I] [Fintype J] [Fintype W] [Fintype V]
  [DecidableEq I] [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W]


abbrev Query (X I : Type) := X × (I → X)

def floorCost (r : Rates ξ) (k : ℕ) (I : Type) [Fintype I] :=
  Fintype.card I * (r.h*(1-3*ξ))*k

def price (r : Rates ξ) (k : ℕ) (I : Type) [Fintype I] :=
  (Fintype.card I:ℝ)*r.β*((r.radix:ℝ)^k*k)

variable (T : Model r k X L)

def size (z : Query X I) : ℝ := ∑ i,((T.G.hit z.1 (z.2 i)).card:ℝ)

abbrev Test (I : Type) [Fintype I] (T : Model r k X L) :=
  {z : Query X I // floorCost r k I ≤ size T z}

omit [DecidableEq X] [DecidableEq L] in
theorem scaled (T : Model r k X L) (I : Type) [Fintype I] :
    (Fintype.card I:ℝ) * (Fintype.card L * (r.h*(2-3*ξ))) -
      (Fintype.card X:ℝ) * floorCost r k I = price r k I * (r.h/r.β) := by
  have e := r.mass
  rw [T.labels,T.inputs,floorCost,price,Nat.cast_mul,Nat.cast_pow]
  field_simp
  ring

omit [DecidableEq I] [DecidableEq X] [DecidableEq L] in
theorem spent (c : I → L → Bool)
    (h : ∀ z : Test I T, ∃ i, ∃ l ∈ T.G.hit z.val.1 (z.val.2 i), c i l=true) :
    price r k I ≤ ∑ i,((univ.filter (fun l => c i l)).card:ℝ) := by
  choose y e u using fun i => T.strong (c i)
  have bound (x : X) :
      (∑ i,((T.G.hit x (y i x)).card:ℝ)) ≤ floorCost r k I := by
    by_contra! g
    obtain ⟨i,l,a,v⟩ := h ⟨(x,fun i => y i x),g.le⟩
    have w := e i x l a
    simp only [w] at v
    contradiction
  have b := sum_le_sum (s:=univ) (fun x _ => bound x)
  rw [sum_comm,sum_const,card_univ,nsmul_eq_mul] at b
  have q := (sum_le_sum (s:=univ) (fun i _ => u i)).trans b
  simp_rw [demand_explicit] at q
  rw [sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul,←sum_mul] at q
  apply le_of_mul_le_mul_right _ (div_pos (zero_lt_one.trans_le r.scale) r.mass)
  rw [← scaled T I]
  linarith only [q]

omit [DecidableEq I] [DecidableEq X] [DecidableEq L] in
theorem floor_min (p : ξ ≤ 1/6) (h : 2 ≤ k) [Nonempty I] :
    1 ≤ floorCost r k I := by
  have a := r.scale
  have c : 1 ≤ (Fintype.card I:ℝ) := by exact_mod_cast Fintype.card_pos (α:=I)
  have b := mul_le_mul a (show 1/2 ≤ 1-3*ξ from by linarith) (by norm_num) (by linarith)
  have e := mul_le_mul c b (by norm_num) (by linarith)
  have u : (2:ℝ) ≤ k := by exact_mod_cast h
  exact (show (1:ℝ) ≤ 1*(1*(1/2))*2 by norm_num).trans
    (mul_le_mul e u (by norm_num) (by linarith))

end
end EpsNets3D.Transversals.Tower
