module

public import EpsNetsAnalysis.Transversals.Slots.Square
public import EpsNetsAnalysis.Transversals.Slots.Portion

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I U : Type} [Fintype I] [Fintype U] {R : I → I → Prop} {W : U → U → Prop}
  {π : U → I} {i : I} {u v : U} {D M m n t k B : ℕ} {a : I → ℕ} {c : Bool}

theorem allocate {w : I → ℝ} (h : Feasible R w) (v : 0 < D) :
    ∃ a : I → ℕ,(∀ i,a i ≤ D) ∧ (∀ j,D ≤ ∑ i ∈ req R j,a i) ∧
      ((∑ i,a i:ℕ):ℝ)/D ≤ (∑ i,w i)+Fintype.card I/(D:ℝ) := by
  let a := fun i => ⌈(D:ℝ)*w i⌉₊
  have b : 0 < (D:ℝ) := by positivity
  refine ⟨a,fun i => Nat.ceil_le.mpr (mul_le_of_le_one_right b.le (h.hi i)),fun j => ?_,?_⟩
  · have u : (D:ℝ) ≤ ∑ i ∈ req R j,(a i:ℝ) := by
      apply (le_mul_of_one_le_right b.le (h.hit j)).trans
      rw [load,mul_sum]
      exact sum_le_sum fun i _ => Nat.le_ceil _
    exact_mod_cast u
  rw [div_le_iff₀ b,add_mul,div_mul_cancel₀ _ b.ne',mul_comm _ (D:ℝ),mul_sum,Nat.cast_sum]
  have u (i : I) : (a i:ℝ) ≤ D*w i+1 := (Nat.ceil_lt_add_one (mul_nonneg b.le (h.lo i))).le
  simpa [sum_add_distrib] using sum_le_sum (s:=univ) (fun i _ => u i)

def groups (m : ℕ) (h : ∀ i,a i ≤ D) :
    Portions (Prod.fst : I × Fin (m*D) → I) m a :=
  Portions.fromTags
    (fun i b j => (i,finProdFinEquiv (b,Fin.castLE (h i) j))) (fun _ _ _ => rfl)
    (fun i b c j u e => by
      have v := finProdFinEquiv.injective (congrArg Prod.snd e)
      exact ⟨congrArg Prod.fst v,Fin.ext (congrArg (fun p => p.2.val) v)⟩)

theorem portions_grid {w : I → ℝ} (h : Feasible R w) (v : 2 ≤ D) (z : 0 < B)
    (r : 1+B*t^2 ≤ m) (u : 2*(t+1) < D*m) {G : I × Fin (m*D) → I × Fin (m*D) → Prop}
    (e : Expansion R G Prod.fst) (c : Bool) :
    ∃ E,Law E ∧ Relax G (t+1) c E ∧ E cost ≤
      ((∑ i,w i)+Fintype.card I/(D:ℝ))*Real.exp (12/B) := by
  obtain ⟨a,b,p,y⟩ := allocate h (show 0 < D by omega)
  obtain ⟨E,g,q,l⟩ := ((groups m b).divide e p).square v z r u c
  exact ⟨E,g,q,l.trans (mul_le_mul_of_nonneg_right y (Real.exp_pos _).le)⟩

end
end EpsNets3D.Transversals.Rank
