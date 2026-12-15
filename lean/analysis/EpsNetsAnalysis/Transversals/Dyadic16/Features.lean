module

public import EpsNetsAnalysis.Transversals.Dyadic16.Score
public import EpsNetsAnalysis.Transversals.Transfer16.Transfer

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

open Embedding16

abbrev Axis (h : ℕ) := (Fin h × Fin 4) ⊕ Unit

def scale (k i : ℕ) := 9*((4:ℝ)^(k-i))^2

def coeff (k : ℕ) (r : Label) : Fin 4 → ℝ :=
  ![2*scale k r.1 * digit k (corner k r).1,-scale k r.1,
    2*scale k (k-r.1) * digit k (corner k r).2,-scale k (k-r.1)]

def offset (k : ℕ) (r : Label) :=
  3*((4:ℝ)^k)^2-scale k r.1*(digit k (corner k r).1)^2-
    scale k (k-r.1)*(digit k (corner k r).2)^2

def feat (k : ℕ) (z : Cell) : Fin 4 → ℝ :=
  ![digit k z.1,(digit k z.1)^2,digit k z.2,(digit k z.2)^2]

def u (a : Rows h k) : Axis h → ℝ :=
  pair (singleBlock a.1 (coeff k a.2.val)) (fun _ => offset k a.2.val)

def v (y : Choices h k) : Axis h → ℝ :=
  pair (fun i => feat k (y i.1).val i.2) (fun _ => 1)

theorem eval (a : Rows h k) (y : Choices h k) :
    dot (u a) (v y) = score k a.2.val (y a.1).val := by
  rw [u,v,dot_pair_one,single_dot]
  simp [feat,coeff,dot,Fin.sum_univ_succ,offset,scale,score,penalty]
  ring

theorem u_inj : Function.Injective (u (h:=h) (k:=k)) := by
  rintro ⟨j,a⟩ ⟨l,b⟩ t
  by_cases e : j=l
  · subst l
    have g : a=b := by
      apply Subtype.ext
      apply separated (full a) (full b)
      intro z m
      have eq := congrArg (fun f => dot f (v (fun _ : Fin h => (⟨z,m⟩ : Square k)))) t
      change dot (u (j,a)) _ = dot (u (j,b)) _ at eq
      rw [eval,eval] at eq
      have c := score_sign a ⟨z,m⟩
      have d := score_sign b ⟨z,m⟩
      dsimp only at c d eq
      constructor
      · intro i
        by_contra x
        linarith only [eq,c.1 i,d.2 x]
      intro i
      by_contra x
      linarith only [eq,c.2 x,d.1 i]
    rw [g]
  have z := congrFun t (Sum.inl (j,1))
  simp [u,pair,singleBlock,e,coeff,scale] at z

theorem v_inj : Function.Injective (v (h:=h) (k:=k)) := by
  intro x y e
  funext j
  have t := mem_cells.mp (x j).property
  have r := mem_cells.mp (y j).property
  apply Subtype.ext
  refine Prod.ext (bits_injective (B:=4) (by decide) t.1 r.1 ?_)
    (bits_injective (B:=4) (by decide) t.2 r.2 ?_)
  · exact Nat.cast_injective (R:=ℝ) (congrFun e (.inl (j,0)))
  exact Nat.cast_injective (R:=ℝ) (congrFun e (.inl (j,2)))

def integral (x : ℝ) := ∃ z : ℤ,x=z

theorem icoeff (k : ℕ) (r : Label) (a : Fin 4) : integral (coeff k r a) := by
  fin_cases a <;> simp [coeff,scale,digit,integral] <;>
    norm_cast <;> simp

theorem io (k : ℕ) (r : Label) : integral (offset k r) := by
  unfold integral offset scale digit
  refine ⟨3*((4:ℤ)^k)^2-9*(4^(k-r.1))^2*(bits 4 k (corner k r).1:ℤ)^2-
    9*(4^(k-(k-r.1)))^2*(bits 4 k (corner k r).2:ℤ)^2,?_⟩
  push_cast
  rfl

theorem iu (x : Rows h k) (i : Axis h) : integral (u x i) := by
  rcases i with ⟨j,a⟩|b
  · change integral (if j=x.1 then coeff k x.2.val a else 0)
    split
    · exact icoeff ..
    exact ⟨0,by simp⟩
  exact io ..

theorem iv (y : Choices h k) (i : Axis h) : integral (v y i) := by
  rcases i with ⟨j,a⟩|b
  · change integral (feat k (y j).val a)
    fin_cases a <;> simp [feat,integral,digit] <;> norm_cast <;> simp
  exact ⟨1,by change (1:ℝ) = _;simp⟩

end
end EpsNets3D.Transversals.Dyadic16
