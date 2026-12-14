module

public import EpsNetsAnalysis.Transversals.Precision16.Preserve
public import EpsNetsAnalysis.Transversals.Oct16.Finite

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Embedding16 Fusion16
variable {V Y : Type} {d D h n k : ℕ} {H x y z : ℝ} {R S : V → V → Prop}

open Tower Shared

/-- 短坐标的单源例子中，n 是非源站点个数的上界。 -/
def Core (d n : ℕ) (w t H : ℝ) :=
  ∃ (V : Type) (_ : Fintype V) (X : V → Space d), Nonempty V ∧ Fintype.card V ≤ n ∧
    Function.Injective X ∧ Valid X ∧ short X H ∧ lp (Eucl X) ≤ w ∧ t ≤ gap (Eucl X)

theorem Core.mono {w t w' t' : ℝ} (g : Core d n w t H) (p : w ≤ w') (q : t' ≤ t) :
    Core d n w' t' H := by
  obtain ⟨A,u,P,v,c,i,j,a,b,g⟩ := g
  exact ⟨A,u,P,v,c,i,j,a,b.trans p,q.trans g⟩

variable [Fintype Y] (e : Y ↪ Fin d)

def pad (x : Y → ℝ) : Fin d → ℝ := fun i => place e x i

theorem padded (x y : Y → ℝ) :
    margin (pad e x) (pad e y) = margin x y := by
  have a (x y : Y → ℝ) : dot (pad e x) (pad e y) = dot x y := by
    rw [←place_inner e x y,inner_sum]
    rfl
  rw [margin,a,a,margin]

theorem pad_bound {x : Y → ℝ} (g : small h 132 x) : small h 132 (pad e x) := by
  intro j
  rw [pad]
  by_cases k : ∃ i, e i = j
  · obtain ⟨i,rfl⟩ := k
    rw [at_place]
    exact g i
  rw [remaining e _ _ k]
  exact zero_budget (Nat.cast_nonneg _) _

theorem pack [Fintype V] {P : V → Y → ℝ} (g : Realizes R S P)
    (f : Fintype.card Y ≤ d) (p : 2 ≤ (h:ℝ)) (q : d ≤ h)
    (l : ∀ i, small h 132 (P i)) (a : Fintype.card V ≤ h^d) :
    Nonempty (Encoded R S (Fin d) ((h:ℝ)^284)) := by
  obtain ⟨u⟩ : Nonempty (Y ↪ Fin d) := Function.Embedding.nonempty_of_card_le
    (by rwa [Fintype.card_fin])
  have v : Realizes R S (pad u ∘ P) := by
    constructor
    · intro i j x
      rw [Function.comp_apply,Function.comp_apply,padded]
      exact g.accepted i j x
    intro i j x
    rw [Function.comp_apply,Function.comp_apply,padded]
    exact g.rejected i j x
  exact distributed v p (by rwa [Fintype.card_fin]) (fun i => pad_bound u (l i))
    (by rwa [Fintype.card_fin])

variable [Fintype V] {w t : ℝ}

/-- 从覆盖费用与收入界导出对实际欧氏单源实例的结论。 -/
theorem core (M : Ledger V x y) (G : Encoded M.earns M.allows (Fin d) H)
    (p : 0 ≤ H) (a : Fintype.card V ≤ n) (b : 1 ≤ x) (q : x+fee ≤ w)
    (u : 0 ≤ t) (z : t*(x+fee) ≤ y) : Core d n w t H := by
  have v : Nonempty V := by
    by_contra! c
    have l := M.mass
    simp at l
    linarith
  have s := Oct16.extract M G p
  rw [Fintype.card_fin] at s
  obtain ⟨X,i,j,h,r,m⟩ := s
  have e := r.trans (le_add_of_nonneg_right (zero_le_one.trans positive_fee))
  refine ⟨V,_,X,v,a,i,j,h,e.trans q,?_⟩
  rw [gap,le_div_iff₀ (zero_lt_one.trans_le j.solvable.one)]
  exact (mul_le_mul_of_nonneg_left e u).trans (z.trans m)

end
end EpsNets3D.Transversals.Precision16
