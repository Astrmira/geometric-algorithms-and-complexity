module

public import EpsNetsAnalysis.Transversals.Remaining.Quartic
public import EpsNetsAnalysis.Transversals.Remaining.CopyLabels

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k : ℕ} {u : Fin n} {g : Input n k}

def easy : Vec (Fin 9) := ![1,0,0,0,0,0,0,0,0]

def Input.coeff (g : Input n k) : Check n k → Vec (Fin 9)
  | .inl c => shade (num c)
  | .inr (x,y) => if g.veto x y then forbid ((n:ℤ)^4+1)
      (num (g.color x)) (num (g.color y)) (num x) (num y) else easy

theorem Input.test (g : Input n k) (u : Fin n) (t : Check n k) :
    0 < innerZ (g.point u) (g.coeff t) ↔ g.pass u t := by
  cases t with
  | inl c =>
    rw [coeff,point,shade_eq,pass]
    by_cases h : g.color u = c
    · simp [h]
    have q := square_gap h
    exact iff_of_false (by omega) h
  | inr p =>
    obtain ⟨x,y⟩ := p
    by_cases v : g.veto x y
    · rw [coeff,ite_eq_left v,point,forbid_eq,forbidden_sign,pass]
      simp [v]
    simp [coeff,pass,v,point,feature,innerZ,Fin.sum_univ_succ,easy]

theorem Input.failed (g : Input n k) (u : Fin n) (t : Check n k) (p : ¬g.pass u t) :
    innerZ (g.point u) (g.coeff t) ≤ 0 := le_of_not_gt (fun r => p ((g.test u t).mp r))

-- 用平方和代替最大值，缩放量为显式整数。
def limit {I J : Type} [Fintype I] [Fintype J] (f : I → Vec J) := 3 + ∑ i, sq (f i)

theorem limit_ge {I J : Type} [Fintype I] [Fintype J] (f : I → Vec J) :
    3 ≤ limit f := by
  have k := sum_nonneg (s:=univ) (fun i _ => sq_nonneg (f i))
  unfold limit;omega

theorem limit_above {I J : Type} [Fintype I] [Fintype J] (f : I → Vec J) (i : I) :
    sq (f i) < limit f := by
  have k := single_le_sum (f:=fun l => sq (f l)) (fun j _ => sq_nonneg (f j)) (mem_univ i)
  unfold limit;omega

end
end EpsNets3D.Transversals.Parametric
