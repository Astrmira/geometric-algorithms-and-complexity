module

public import EpsNetsAnalysis.Transversals.Column16.Table

@[expose] public section

namespace EpsNets3D.Transversals.Column16
noncomputable section
open scoped Classical
open Finset

open Nav BinaryGrid Grid Dyadic16 Embedding16 Fusion16
variable {h k l d : ℕ}

abbrev Axis (h : ℕ) := (Fin h × Fin 2) ⊕ Fin 3

def row (x : Rows h k) : Axis h → ℝ :=
  pair (singleBlock x.1 ![coeff k x.2.val 2,coeff k x.2.val 3])
    ![coeff k x.2.val 0,coeff k x.2.val 1,offset k x.2.val]

def col (a : Data h k) : Axis h → ℝ :=
  pair (fun i => ![digit k (a.2 i.1),(digit k (a.2 i.1))^2] i.2)
    ![digit k (2*a.1.val),(digit k (2*a.1.val))^2,1]

theorem eval (p : 1 ≤ k) (x : Rows h k) (a : Data h k) :
    dot (row x) (col a) = score k x.2.val (cellOf p a x.1).val := by
  rw [row,col,dot_pair,single_dot]
  simp [coeff,dot,Fin.sum_univ_succ,Dyadic16.offset,scale,score,penalty,cellOf]
  ring

theorem row_inj : Function.Injective (row (h:=h) (k:=k)) := by
  rintro ⟨i,a⟩ ⟨j,b⟩ e
  by_cases u : i=j
  · subst j
    let a₀ : Dyadic16.Piece k false := ⟨a.val,mem_filter.mpr ⟨full a,by simp⟩⟩
    let b₀ : Dyadic16.Piece k false := ⟨b.val,mem_filter.mpr ⟨full b,by simp⟩⟩
    have t : Dyadic16.u (i,a₀) = Dyadic16.u (i,b₀) := by
      funext q
      rcases q with ⟨l,m⟩|v
      · by_cases c : l=i
        · subst l
          have g (v : Fin 2) := congrFun e (.inl (i,v))
          simp only [row,pair,Sum.elim_inl,singleBlock,ite_true] at g
          simp only [Dyadic16.u,pair,Sum.elim_inl,singleBlock,ite_true,a₀,b₀]
          fin_cases m
          · exact congrFun e (.inr 0)
          · exact congrFun e (.inr 1)
          · exact g 0
          exact g 1
        simp [Dyadic16.u,pair,singleBlock,c]
      exact congrFun e (.inr 2)
    have y : a=b := Subtype.ext (congrArg (fun x => x.2.val) (u_inj t))
    rw [y]
  have g := congrFun e (.inl (i,1))
  simp [row,pair,singleBlock,u,coeff,scale] at g

theorem col_inj (p : 1 ≤ k) : Function.Injective (col (h:=h) (k:=k)) := by
  intro a b e
  have r (i : Start k) : 2*i.val < 2^k := by
    have v := Nat.mul_lt_mul_of_pos_left i.isLt (by decide : 0 < 2)
    rwa [half p] at v
  refine Prod.ext (Fin.ext ?_) (funext fun i => Fin.ext ?_)
  · apply Nat.eq_of_mul_eq_mul_left (by decide : 0 < 2)
    apply bits_injective (B:=4) (by decide) (r a.1) (r b.1)
    exact Nat.cast_injective (R:=ℝ) (congrFun e (.inr 0))
  apply bits_injective (B:=4) (by decide) (a.2 i).isLt (b.2 i).isLt
  exact Nat.cast_injective (R:=ℝ) (congrFun e (.inl (i,0)))

end
end EpsNets3D.Transversals.Column16
