module

public import EpsNetsAnalysis.Transversals.Shared.Round
public import EpsNetsAnalysis.Transversals.Shared.Log
public import EpsNetsAnalysis.Transversals.Navigation.Sweep
public import EpsNetsAnalysis.Transversals.Navigation.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def coords (x : I → Space d) (i : I) (j : Fin d) := pole (x i) j

theorem test {x : I → Space d} (z : Space d) :
    Strict (Shallow.row ∘ coords x) (univ.filter fun i => edge (x i) z) := by
  have e : (univ.filter fun i => edge (x i) z) =
      half (coords x) (fun j => 2*z j) (-1) false := by
    ext i
    simp only [half,mem_filter,mem_univ,true_and,Bool.false_eq_true,false_and,or_false]
    have l : ∑ j, coords x i j * (2*z j) = 2*inner ℝ (pole (x i)) z := by
      rw [inner_sum,mul_sum]
      exact sum_congr rfl fun j _ => by rw [coords];ring
    rw [l]
    by_cases h : x i=0
    · norm_num [h,edge,pole]
    rw [edge_pole h]
    constructor <;> intro u <;> linarith only [u]
  rw [e]
  exact strict_half ..

def normalized (a : Feasible R w) (p : 0 < ∑ i,w i) : Law I where
  mass i := w i / (∑ j,w j)
  nonneg i := div_nonneg (a.lo i) p.le
  total := by rw [←sum_div,div_self p.ne']

omit [DecidableEq I] [Fintype J] in
theorem norm_mass (a : Feasible R w) (p : 0 < ∑ i,w i) (j : J) :
    1/(∑ i,w i) ≤ mass (normalized a p) (univ.filter fun i => R i j) := by
  unfold mass normalized
  dsimp only
  rw [←sum_div]
  exact div_le_div_of_nonneg_right (a.hit j) p.le

variable [Nonempty I] {x : I → Space d}

theorem single (D : 4 ≤ d) (h : Valid x) :
    gap (Eucl x) ≤ factor d (lp (Eucl x)) := by
  have s := h.solvable
  obtain ⟨w,a,e⟩ := s.optimal
  have T := a.total
  have p := zero_lt_one.trans_le T
  obtain ⟨U,_,u,v⟩ := strong D T (normalized a p) (Shallow.row ∘ coords x)
  have c : Cover (Eucl x) U := by
    intro j
    obtain ⟨i,m,l⟩ := v _ (test (x:=x) (x j)) (norm_mass a p j)
    exact ⟨i,m,(mem_filter.mp l).2⟩
  rw [gap,←e,div_le_iff₀ p]
  exact (Nat.cast_le.mpr c.opt_le).trans (u.trans (upper_le _ T))

def capSize (n : ℕ) := log (2*n:ℝ)+1
def kappa (d : ℕ) : ℝ := kiss (Space d)

omit [DecidableEq I] [Nonempty I] in
theorem single_le (h : Valid x) : lp (Eucl x) ≤ kappa d :=
  h.solvable.lp_opt.trans (Nat.cast_le.mpr h.kissing)

theorem single_bound (D : 4 ≤ d) (h : Valid x) (a : lp (Eucl x) ≤ K)
    (n : ℕ) (l : Fintype.card I ≤ n) :
    gap (Eucl x) ≤ min (factor d (min (kappa d) K)) (capSize n) := by
  have c := h.solvable.one
  refine le_min ((single D h).trans (factor_mono _ c (le_min (single_le h) a))) ?_
  have m := Fintype.card_pos (α:=I)
  rw [gap,div_le_iff₀ (zero_lt_one.trans_le c)]
  have b := logarithmic h.solvable (2*n) (by omega)
    (fun i => card_filter_le .. |>.trans (by rw [card_univ];omega))
  simpa only [capSize,Nat.cast_mul,Nat.cast_ofNat] using b

end
end EpsNets3D.Transversals.Shared
