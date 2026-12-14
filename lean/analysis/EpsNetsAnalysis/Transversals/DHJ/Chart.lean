module

public import Mathlib.Combinatorics.HalesJewett
public import EpsNetsAnalysis.Transversals.FiniteLaw.Joint

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}


/-- 字母表、自由坐标、环境坐标依次列出。每个自由坐标至少出现一次。 -/
structure Chart (A I J : Type) where
  atPos : J → A ⊕ I
  covers : ∀ i,∃ j,atPos j=Sum.inr i

namespace Chart

instance [Fintype I] [Fintype A] [Fintype J] : Fintype (Chart A I J) :=
  Fintype.ofInjective atPos (by rintro ⟨f,a⟩ ⟨g,b⟩ h;change f=g at h;cases h;rfl)

def run (E : Chart A I J) (f : A → B) (x : I → B) (j : J) :=
  Sum.elim f x (E.atPos j)

def read (E : Chart A I J) := E.run id
def lift (E : Chart A I J) := E.run some

theorem injective (E : Chart A I J) (f : A → B) : Function.Injective (E.run f) := by
  intro x y h
  funext i
  obtain ⟨j,e⟩ := E.covers i
  simpa only [run,e,Sum.elim_inr] using congrFun h j

def refl (A I : Type) : Chart A I I := ⟨Sum.inr,fun i => ⟨i,rfl⟩⟩

def comp (E : Chart A J K) (D : Chart A I J) : Chart A I K where
  atPos k := Sum.elim Sum.inl D.atPos (E.atPos k)
  covers i := by
    obtain ⟨j,u⟩ := D.covers i
    obtain ⟨k,v⟩ := E.covers j
    exact ⟨k,by rw [v,Sum.elim_inr,u]⟩

theorem combine (E : Chart A J K) (D : Chart A I J) (f : A → B) (x : I → B) :
    (E.comp D).run f x=E.run f (D.run f x) := by
  funext k
  unfold comp run
  dsimp only
  cases E.atPos k <;> rfl

theorem read_comp (E : Chart A J K) (D : Chart A I J) (x : I → A) :
    (E.comp D).read x=E.read (D.read x) := combine ..

theorem lift_comp (E : Chart A J K) (D : Chart A I J) (x : I → Option A) :
    (E.comp D).lift x=E.lift (D.lift x) := combine ..

def rename (E : Chart A I J) (f : A → B) : Chart B I J where
  atPos j := Sum.map f id (E.atPos j)
  covers i := by
    obtain ⟨j,t⟩ := E.covers i
    exact ⟨j,by rw [t];rfl⟩

theorem rename_read (E : Chart A I J) (f : A → B) (x : I → B) :
    (E.rename f).read x=E.run f x := by
  funext j
  unfold rename read run
  dsimp only
  cases E.atPos j <;> rfl

theorem hj (A B I : Type) [Fintype A] [Fintype B] [Fintype I] :
    ∃ (J : Type) (_ : Fintype J),∀ c : (J → A) → B,
      ∃ E : Chart A I J,∀ x y,c (E.read x)=c (E.read y) := by
  obtain ⟨J,j,s⟩ := Combinatorics.Subspace.exists_mono_in_high_dimension A B I
  refine ⟨J,j,fun c => ?_⟩
  obtain ⟨E,_,h⟩ := s c
  exact ⟨⟨E.idxFun,E.proper⟩,fun x y => (h x).trans (h y).symm⟩

end Chart

end
end EpsNets3D.Transversals.DHJ
