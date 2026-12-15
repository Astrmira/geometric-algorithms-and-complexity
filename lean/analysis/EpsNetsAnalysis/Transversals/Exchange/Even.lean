module

public import EpsNetsAnalysis.Transversals.Exchange.Price
public import EpsNetsAnalysis.Transversals.Exchange.Stock

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


def readyFor (h : Keys H k) (z : Sheet H → Bool) :=
  (∀ b,rich z b) ∧ ∀ j,stocked (boxes h.boxes_eq j) z k

def full (π : Turns H) (z : Cube H → Bool) :=
  thin z ∧ ∀ k (h : Keys H k) i,readyFor h (fun j => spin π (row z) j i)

def keys (H : ℕ) := (range (H+1)).filter (Keys H)

theorem key_mem : k ∈ keys H ↔ Keys H k := by
  rw [keys,mem_filter,mem_range]
  exact ⟨And.right,fun h => ⟨Nat.lt_succ_of_le h.2.1,h⟩⟩

theorem key_num (H : ℕ) : ((keys H).card:ℝ) ≤ H+1 := by
  have h := card_filter_le (range (H+1)) (Keys H)
  rw [card_range] at h
  exact_mod_cast h

theorem thin_prob (b : 64 ≤ H) :
    (product (fun _ : Cube H => bits b)).pr (fun z => ¬thin z) ≤
      Fintype.card (Sheet H)*exp (-(H:ℝ)) := by
  let P := product (fun _ : Cube H => bits b)
  let f := fun y : Fin (width H) → Bool => 4*density H*width H < count y
  have a (j : Sheet H) : P.pr (fun z => f (row z j)) ≤ exp (-(H:ℝ)) := by
    unfold P Law.pr row
    rw [on_rows (bits b) j (fun y => @ite ℝ (f y) (Classical.propDecidable _) 1 0)]
    have w := many_bern (A:=Fin (width H)) (density_ok b)
    rw [Fintype.card_fin] at w
    exact w.trans (exp_le_exp.mpr (by linarith only [width_large (show 0 < H by omega)]))
  rw [←card_univ]
  apply pr_many P _ (fun j z => f (row z j)) (fun i _ => a i)
  intro x g
  obtain ⟨i,u⟩ := not_forall.mp g
  exact ⟨i,mem_univ _,lt_of_not_ge u⟩

theorem ready_prob (b : 64 ≤ H) (h : Keys H k) (π : Turns H) (i : Fin (width H)) :
    (product (fun _ : Cube H => bits b)).pr (fun z => ¬readyFor h
      (fun j => spin π (row z) j i)) ≤
      ((lengthB H:ℝ) + H)*exp (-(H:ℝ)) := by
  let f := fun y : Sheet H → Bool =>
    @ite ℝ (¬readyFor h y) (Classical.propDecidable _) 1 0
  have a := reindex (bits b) (first (fun j => shuffle (π j))).symm
    (fun z => f (fun j => z (i,j)))
  apply a.le.trans
  apply (on_cols (bits b) i f).le.trans
  have q := pairs_rich b h.boxes_eq h.1 h.2.2.2
  apply q.trans
  have r : (times H k:ℝ) ≤ H := Nat.cast_le.mpr (Nat.div_le_self _ _)
  exact mul_le_mul (by linarith) (exp_le_exp.mpr (by linarith only [Nat.cast_nonneg (α:=ℝ) H]))
    (exp_pos _).le (by positivity)

theorem any_prob (b : 64 ≤ H) (π : Turns H) (i : Fin (width H)) :
    (product (fun _ : Cube H => bits b)).pr
      (fun z => ¬∀ k (h : Keys H k),readyFor h (fun j => spin π (row z) j i)) ≤
      (H+1:ℝ)*(((lengthB H:ℝ) + H)*exp (-(H:ℝ))) := by
  let F := fun k z => ¬∀ h : Keys H k,readyFor h (fun j => spin π (row z) j i)
  apply le_trans _ (mul_le_mul_of_nonneg_right (key_num H) (by positivity))
  apply pr_many _ (keys H) F
  · intro k a
    refine (Law.pr_mono _ ?_).trans (ready_prob b (key_mem.mp a) π i)
    exact fun z u v => u (fun _ => v)
  intro z r
  obtain ⟨k,y⟩ := not_forall.mp r
  exact ⟨k,key_mem.mpr (not_forall.mp y).choose,y⟩

def risk (H : ℕ) := (4*(H:ℝ)^4+(H:ℝ)^4*(H+1)*(4*(H:ℝ)^2+H))*exp (-(H:ℝ))

theorem full_prob (b : 64 ≤ H) (π : Turns H) :
    (product (fun _ : Cube H => bits b)).pr (fun z => ¬full π z) ≤ risk H := by
  let P := product (fun _ : Cube H => bits b)
  let F := fun i z => ¬∀ k (h : Keys H k),readyFor h (fun j => spin π (row z) j i)
  have a := pr_many P univ F (X:=fun z => ∃ i, F i z) (fun i _ => any_prob b π i)
    (fun _ e => by obtain ⟨i,v⟩ := e; exact ⟨i,mem_univ _,v⟩)
  refine le_trans (P.pr_mono ?_) ((or_union P (fun z => ¬thin z) (fun z => ∃ i,F i z)).trans
    ((add_le_add (thin_prob b) a).trans_eq ?_))
  · intro z h
    by_cases r : thin z
    · right
      by_contra! w
      exact h ⟨r,fun k a i => w i k a⟩
    exact .inl r
  have l : Fintype.card (Sheet H) = H*(lengthB H*H) := by
    change Fintype.card (Fin H × Fin (lengthB H) × Fin H) = _
    simp only [Fintype.card_prod,Fintype.card_fin]
  rw [card_univ,Fintype.card_fin,l]
  unfold risk width lengthB
  push_cast
  ring

end
end EpsNets3D.Transversals.Exchange
