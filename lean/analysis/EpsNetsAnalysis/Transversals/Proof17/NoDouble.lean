module

public import EpsNetsAnalysis.Transversals.Proof17.PairCut

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

def Minimal (v : A → Space 3) (a : A → Score) :=
  ∀ p, Ordered v (a p) ∧ ∀ u, Ordered v u → (topAt v p (a p)).card ≤ (topAt v p u).card

omit [DecidableEq A] in
theorem minimize (g : General v univ) : ∃ a, Minimal v a := by
  obtain ⟨u,h⟩ := ordered_exists g
  have y (p : A) : ∃ k : ℕ, ∃ a, Ordered v a ∧ (topAt v p a).card = k := ⟨_,u,h,rfl⟩
  choose f r e using fun p => Nat.find_spec (y p)
  exact ⟨f,fun p => ⟨r p,fun a o => (e p).trans_le (Nat.find_min' (y p) ⟨a,o,rfl⟩)⟩⟩

variable {u : A → Score}
omit [DecidableEq A] in
theorem smaller (h : Minimal v u) (t : q ∈ topAt v p (u p)) :
    (topAt v q (u q)).card < (topAt v p (u p)).card :=
  ((h q).2 _ (h p).1).trans_lt (ahead_lt (v:=v) (a:=u p) (mem_univ q) (mem_filter.mp t).2)

theorem spent_once (g : General v univ) (b : Selector v) (h : Minimal v u)
    (w : 2*r+4 ≤ Fintype.card A) :
    2 * (∑ p, ∑ q ∈ topAt v p (u p), rent b r p q) ≤ 3*facets b id r - 2*D v r := by
  let pay (p q) := if q ∈ topAt v p (u p) then rent b r p q else 0
  have e (p q) : pay p q + pay q p ≤ rent b r p q := by
    by_cases t : q ∈ topAt v p (u p)
    · have n : p ∉ topAt v q (u q) := fun x => (smaller h t).not_ge (smaller h x).le
      simp [pay,t,n]
    by_cases l : p ∈ topAt v q (u q)
    · simp [pay,l,t,rent_eq b r q p]
    simpa [pay,l,t] using rent_nn g b w p q
  have s := sum_le_sum (s:=univ) fun p _ => sum_le_sum (s:=univ) fun q _ => e p q
  simp_rw [sum_add_distrib] at s
  rw [sum_comm (f:=fun p q => pay q p),rent_sum g,← two_mul] at s
  simpa [pay,← sum_filter] using s

theorem every_point (g : General v univ) (b : Selector v) (h : Minimal v u) (o : Ordered v a)
    (w : 2*r+4 ≤ Fintype.card A) (p : A) :
    tally b r p (topAt v p a) ≤
      ((r:ℝ)+1)*flag (p ∈ visible v r) + ∑ q ∈ topAt v p (u p), rent b r p q := by
  by_cases l : p ∈ visible v r
  · rw [show flag (p ∈ visible v r)=1 from ite_eq_left l,mul_one]
    obtain ⟨x,c,t⟩ := visible_iff.mp l
    have eq := (tally_walls g (by omega) b r p).invariant (crossing_one g p)
      (Submodule.mem_top : a ∈ (⊤ : Submodule ℝ Score))
      (Submodule.mem_top : u p ∈ (⊤ : Submodule ℝ Score)) (o.clear p) ((h p).1.clear p)
    rw [top_plus,top_plus] at eq
    rw [eq]
    exact local_bill b p w (((h p).2 x c).trans t) (by simp [topAt])
  rw [hidden_value g b o l]
  exact add_nonneg (mul_nonneg (by positivity) (flag_nn _))
    (sum_nonneg fun _ _ => rent_nn g b w _ _)

end
end EpsNets3D.Transversals.Records.PairDepth
