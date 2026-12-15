module

public import EpsNetsAnalysis.Transversals.Packet.Scale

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


def good (k : ℕ) (f g : X → ℝ) (G : Sheet X L) (E : L → Lens) :=
  (∀ l,(E l).short (C.base^k)) ∧
  (∀ l u v,C.R ≤ |v| → (E l).eval u v ≤ -1) ∧
  ∀ x y l u v, |u-f x| ≤ C.μ → |v-g y| ≤ C.μ/C.Q^k →
    C.μ ≤ signed (l ∈ G.hit x y) ((E l).eval u v)

structure Book (k : ℕ) (P : Sheet X L → Prop) where
  f : X → ℝ
  g : X → ℝ
  left : ∀ x,|f x| ≤ C.base^k
  right : ∀ y,|g y| ≤ C.R
  sep : ∀ x y,x ≠ y → C.μ ≤ |f x-f y|
  realizes : ∀ G,P G → ∃ E,C.good k f g G E

def first : C.Book 1 (fun G => ∃ z, G=D.sheet z) where
  f := C.X
  g := C.Y
  left x := by rw [pow_one];linarith only [C.height x,C.below,C.scale]
  right y := by linarith only [C.level y,C.scale]
  sep x y e := by linarith only [C.sepX x y e,C.positive]
  realizes := by
    rintro _ ⟨z,rfl⟩
    refine ⟨C.E z,?_,?_,?_⟩
    · intro i
      rw [pow_one]
      obtain ⟨a,b,c,d⟩ := C.short z i
      exact ⟨a.trans C.below,b.trans C.below,c.trans C.below,d.trans C.below⟩
    · exact fun i u v h => C.localizes _ i u v (Or.inr (by linarith only [h,C.scale]))
    intro x y l u v a b
    exact C.correct _ _ _ _ _ _ a (b.trans (div_le_self C.positive.le
      (one_le_pow₀ C.bigQ)))

theorem in_first {t x : X} {y l : A} {S : Finset A} {T : Finset L} :
    Sum.inl (t,l) ∈ combine x y S T ↔ x=t ∧ l ∈ S := by
  simp only [combine,inl_mem_disjSum,mem_map]
  constructor
  · rintro ⟨i,m,e⟩
    exact ⟨congrArg Prod.fst e,(show i=l from congrArg Prod.snd e) ▸ m⟩
  exact fun e => ⟨l,e.2,Prod.ext e.1 rfl⟩

theorem in_later {t : X} {y z : A} {l : L} {S : Finset A} {T : Finset L} :
    Sum.inr (z,l) ∈ combine t y S T ↔ y=z ∧ l ∈ T := by
  simp only [combine,inr_mem_disjSum,mem_map]
  constructor
  · rintro ⟨i,m,e⟩
    exact ⟨congrArg Prod.fst e,(show i=l from congrArg Prod.snd e) ▸ m⟩
  exact fun e => ⟨l,e.2,Prod.ext e.1 rfl⟩

end Letters

end
end EpsNets3D.Transversals.Packet
