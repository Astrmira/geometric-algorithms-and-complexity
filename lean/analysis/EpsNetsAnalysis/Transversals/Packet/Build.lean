module

public import EpsNetsAnalysis.Transversals.Packet.Book
public import EpsNetsAnalysis.Transversals.Packet.Shift

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}

variable [Fintype Ω] {D : Roll A A Ω}

namespace Letters

variable (C : Letters D)


variable {P : Sheet X L → Prop} (K : C.Book k P)

def inputs (v : A × X) := C.X v.1+C.Q*K.f v.2
def outputs (v : A × X) := C.Y v.1+K.g v.2/C.Q

theorem horizontal (v : A × X) : |C.inputs K v| ≤ C.base^(k+1) := by
  rw [pow_succ]
  exact C.assemble_bound (one_le_pow₀ C.rise) (K.left _) _

theorem vertical (v : A × X) : |C.outputs K v| ≤ C.R := by
  apply (abs_add_le ..).trans
  rw [abs_div,abs_of_pos C.qp]
  have p : |K.g v.2|/C.Q ≤ C.R/4 := (div_le_div_of_nonneg_right (K.right _) C.qp.le).trans
    (div_le_div_of_nonneg_left C.rp.le (by norm_num) C.radix)
  linarith only [C.level v.1,p,C.scale]

theorem distinct (x y : A × X) (e : x ≠ y) : C.μ ≤ |C.inputs K x-C.inputs K y| := by
  by_cases l : x.2=y.2
  · unfold inputs
    rw [l,add_sub_add_right_eq_sub]
    linarith only [C.sepX _ _ (fun g => e (Prod.ext g l)),C.positive]
  exact (show C.μ ≤ 2*C.R by linarith [C.scale,C.small]).trans (C.spread (K.sep _ _ l) _ _)

def unionLens (f : X → Ω) (E : A → L → Lens) : Label A A X L → Lens
  | .inl (x,i) => C.now (C.E (f x) i) (K.f x)
  | .inr (y,l) => C.later (E y l) (C.Y y)

theorem correct_union (f : X → Ω) (g : A → Sheet X L) (E : A → L → Lens)
    (h : ∀ y,C.good k K.f K.g (g y) (E y)) :
    C.good (k+1) (C.inputs K) (C.outputs K) (chain (D.sheet ∘ f) g) (C.unionLens K f E) := by
  refine ⟨?_,?_,?_⟩
  · rintro (⟨t,i⟩|⟨y,l⟩) <;> rw [pow_succ]
    · exact C.now_bound (one_le_pow₀ C.rise) (C.short _ _) (K.left _)
    exact C.later_bound (one_le_pow₀ C.rise) ((h y).1 l) (by linarith [C.level y,C.scale])
  · rintro (⟨t,i⟩|⟨y,l⟩) u v a
    · rw [unionLens,now_eval]
      exact C.localizes _ i _ _ (Or.inr (by linarith only [a,C.scale]))
    rw [unionLens,later_eval]
    exact (h y).2.1 l _ _ (C.far_y y a)
  rintro ⟨i,t⟩ ⟨j,w⟩ (⟨z,r⟩|⟨z,r⟩) u v a b
  · simp only [chain,in_first,unionLens,now_eval,Function.comp_apply]
    by_cases e : t=z
    · subst z
      simp only [true_and]
      exact C.correct _ i j r _ _ (by
        rw [show u - C.Q*K.f t - C.X i = u-(C.X i+C.Q*K.f t) by ring]
        exact a) (C.near_y j (K.right w) b)
    rw [signed,ite_eq_right (fun d => e d.1)]
    have n := C.localizes (f z) r (u-C.Q*K.f z) v (Or.inl (C.missed_x (i:=i) (K.sep _ _ e) a))
    linarith only [n,C.small]
  simp only [chain,in_later,unionLens,later_eval]
  by_cases e : j=z
  · subst z
    simp only [true_and]
    exact (h j).2.2 t w r _ _ (C.right_x i a) (C.right_y j b)
  rw [signed,ite_eq_right (fun d => e d.1)]
  have n := (h z).2.1 r (u/C.Q) _ (C.wrong_y e (C.near_y j (K.right w) b))
  linarith only [n,C.small]

def grow : C.Book (k+1) (fun W => ∃ (f : X → Ω) (g : A → Sheet X L),
    (∀ y,P (g y)) ∧ W=chain (D.sheet ∘ f) g) where
  f := C.inputs K
  g := C.outputs K
  left := C.horizontal K
  right := C.vertical K
  sep := C.distinct K
  realizes := by
    rintro _ ⟨f,g,h,rfl⟩
    choose E e using fun y => K.realizes _ (h y)
    exact ⟨_,C.correct_union K f g E e⟩

theorem build (u : Built D k P) : Nonempty (C.Book k P) := by
  induction u with
  | unit => exact ⟨C.first⟩
  | grow _ ih => exact ih.map C.grow

end Letters

end
end EpsNets3D.Transversals.Packet
