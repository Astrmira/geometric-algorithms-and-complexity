module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}


def place (d : ℕ) (a b : ℤ) : Space (d+2) :=
  WithLp.toLp 2 (Fin.cases (a:ℝ) (Fin.cases (b:ℝ) (fun _ => 0)))

theorem place_pair (d : ℕ) (a b x y : ℤ) :
    inner ℝ (place d a b) (place d x y) = (a:ℝ)*x+(b:ℝ)*y := by
  rw [PiLp.inner_apply,Fin.sum_univ_succ,Fin.sum_univ_succ]
  simp [place,mul_comm]
  rfl

theorem place_edge (d : ℕ) (a b x y : ℤ) :
    edge (place d a b) (place d x y) ↔ 0 < 2*(a*x+b*y)-(a^2+b^2) := by
  rw [edge,←real_inner_self_eq_norm_sq,place_pair,place_pair]
  rw [sub_pos,sq,sq]
  exact_mod_cast (Iff.rfl : ((a:ℝ)*a+(b:ℝ)*b < 2*((a:ℝ)*x+(b:ℝ)*y)) ↔ _)

theorem place_x {j' : ℤ} (h : place d a b=place d c j') : a=c := by
  exact_mod_cast (show (a:ℝ)=c from congrArg (fun u => u 0) h)

theorem place_integral (d : ℕ) (a b : ℤ) (i : Fin (d+2)) :
    ∃ z : ℤ,place d a b i=z := by
  refine Fin.cases ⟨a,rfl⟩ (fun j => ?_) i
  exact Fin.cases ⟨b,rfl⟩ (fun _ => ⟨0,by simp [place]⟩) j

end
end EpsNets3D.Transversals.Rank.Seven
