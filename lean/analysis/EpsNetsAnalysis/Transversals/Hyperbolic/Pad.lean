module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Plane

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

/-- 第一坐标为新添的实数，其余 d 个坐标顺次保留。 -/
def append (s : ℝ) (u : Space d) : Space (d+1) :=
  WithLp.toLp 2 (Fin.cons s u.ofLp)

@[simp] theorem head (s : ℝ) (u : Space d) : append s u 0 = s := by simp [append]
@[simp] theorem tail (s : ℝ) (u : Space d) (i : Fin d) :
    append s u i.succ = u i := by simp [append]

theorem dot (s t : ℝ) (u v : Space d) :
    inner ℝ (append s u) (append t v) = s*t + inner ℝ u v := by
  simp [inner_sum,Fin.sum_univ_succ]

theorem squared (s : ℝ) (u : Space d) : ‖append s u‖^2 = s^2+‖u‖^2 := by
  rw [←real_inner_self_eq_norm_sq,dot,real_inner_self_eq_norm_sq,pow_two s]

theorem tail_inj (u v : Space d) (h : append s u = append r v) : u = v := by
  ext i
  simpa using congrArg (fun z : Space (d+1) => z i.succ) h

theorem rational_append (q : ℚ) {u : Space d} (h : Rational u) :
    Rational (append (q:ℝ) u) := by
  intro i
  cases i using Fin.cases with
  | zero => exact ⟨q,(head _ _).symm⟩
  | succ i => rw [tail];exact h _

def pad (z : ℝ × Space d) : ℝ × Space (d+1) := (z.1,append 0 z.2)

theorem isometry (A B : ℝ × Space d) : form (pad A) (pad B) = form A B := by
  simp [form,pad,dot]

theorem pad_zero (d : ℕ) : pad (source (Space d)) = source _ := by
  unfold pad source
  refine Prod.ext ?_ ?_
  · rfl
  ext i
  cases i using Fin.cases <;> simp

theorem pad_inj (d : ℕ) : Function.Injective (@pad d) := by
  intro A B h
  have u := congrArg Prod.fst h
  have v := congrArg Prod.snd h
  exact Prod.ext u (tail_inj A.2 B.2 (s:=0) (r:=0) v)

theorem Configuration.pad_up {f : I → ℝ × Space d} (h : Configuration f) :
    Configuration (pad ∘ f) := by
  refine ⟨?_,(pad_inj d).comp h.distinct,?_,?_⟩
  · intro i
    refine ⟨(h.form i).1,?_⟩
    simp only [Function.comp_apply,pad,squared,ne_eq,OfNat.ofNat_ne_zero,not_false_eq_true,
      zero_pow,zero_add]
    exact (h.form i).2
  · intro i
    rw [←pad_zero d]
    exact (pad_inj d).ne (h.away i)
  intro i
  exact ⟨(h.rational i).1,by simpa [pad] using rational_append 0 (h.rational i).2⟩

theorem qgaps_mono : qgaps d ⊆ qgaps (d+1) := by
  rintro _ ⟨I,t,n,f,g,rfl⟩
  refine ⟨I,t,n,_,g.pad_up,?_⟩
  have a : compare (source _) (pad ∘ f) = compare (source _) f := by
    funext i j
    rw [compare,compare,Function.comp_apply,Function.comp_apply,←pad_zero d,isometry,isometry]
  rw [a]

end
end EpsNets3D.Transversals.Hyp
