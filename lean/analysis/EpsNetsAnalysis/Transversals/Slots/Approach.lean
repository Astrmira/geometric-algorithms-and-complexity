module

public import EpsNetsAnalysis.Transversals.Slots.Allocate
public import EpsNetsAnalysis.Transversals.Slots.Fraction
public import EpsNetsAnalysis.Transversals.Slots.Rays

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav Filter Topology
variable {I : Type} [Fintype I] {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {m n B t d D : ℕ} {c : Bool}

theorem continuous_slots (x y : ℝ) :
    Tendsto (fun n : ℕ => (x+y/n)*Real.exp (12/n)) atTop (𝓝 x) := by
  have h := tendsto_natCast_atTop_atTop (R:=ℝ)
  simpa using (tendsto_const_nhds (x:=x) |>.add (h.const_div_atTop y)).mul
    (Real.continuous_exp.continuousAt.tendsto.comp (h.const_div_atTop 12))

theorem approach (p : Valid x) (r : Function.Injective x) (g : 0 < t) (c : Bool)
    {y : ℝ} (u : lp (Eucl x) < y) :
    ∃ (n : ℕ) (_ : 0 < n) (z : I × Fin n → H) (E : Exp (I × Fin n)),
      Function.Injective z ∧ Valid z ∧ opt (Eucl z)=opt (Eucl x) ∧
      lp (Eucl z)=lp (Eucl x) ∧ Law E ∧ Relax (Eucl z) t c E ∧ E cost < y := by
  obtain ⟨w,h,a⟩ := p.solvable.optimal
  obtain ⟨D,l,b⟩ := ((eventually_ge_atTop 2).and
    ((continuous_slots (lp (Eucl x)) (Fintype.card I)).eventually (gt_mem_nhds u))).exists
  obtain ⟨t,rfl⟩ := Nat.exists_eq_succ_of_ne_zero g.ne'
  let m := 1+D*t^2+2*(t+1)
  have v : 0 < D := by omega
  have s : 0 < m*D := by unfold m;positivity
  obtain ⟨δ,_,j,k,e⟩ := rays_exist p r s
  have q : 2*(t+1) < D*m := lt_of_lt_of_le (by unfold m;omega) (Nat.le_mul_of_pos_left m v)
  obtain ⟨E,f,d,i⟩ := portions_grid h l v (show 1+D*t^2 ≤ m by unfold m;omega) q e c
  rw [a] at i
  exact ⟨_,s,_,_,k,j,e.same p.solvable,e.same_lp p.solvable,f,d,i.trans_lt b⟩

end
end EpsNets3D.Transversals.Rank
