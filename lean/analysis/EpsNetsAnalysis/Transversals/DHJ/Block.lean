module

public import EpsNetsAnalysis.Transversals.DHJ.Chart

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}


abbrev join (x : I → A) (y : J → A) : I ⊕ J → A := Sum.elim x y

theorem decompose (v : I ⊕ J → A) :
    join (v ∘ Sum.inl) (v ∘ Sum.inr)=v := by
  funext p;cases p <;> rfl

def Active (x : I → Option A) := ∃ i,x i=none
def fill (a : A) (x : I → Option A) (i : I) := (x i).getD a

def Free (S : (I → A) → Prop) := ∀ l : I → Option A,Active l → ¬∀ a,S (fill a l)

namespace Chart

theorem active (E : Chart A I J) {x : I → Option A} (h : Active x) :
    Active (E.lift x) := by
  obtain ⟨i,l⟩ := h
  obtain ⟨j,v⟩ := E.covers i
  exact ⟨j,by simp only [lift,run,v,Sum.elim_inr,l]⟩

theorem fill_lift (E : Chart A I J) (a : A) (l : I → Option A) :
    fill a (E.lift l)=E.read (fill a l) := by
  funext j
  simp only [lift,run,fill,read]
  cases E.atPos j <;> rfl

theorem lift_some (E : Chart A I J) (x : I → A) :
    E.lift (some ∘ x)=some ∘ E.read x := by
  funext j
  simp only [lift,run,read,Function.comp_apply]
  cases E.atPos j <;> rfl

def left (y : J → A) : Chart A I (I ⊕ J) :=
  ⟨join Sum.inr (Sum.inl ∘ y),fun i => ⟨Sum.inl i,rfl⟩⟩

def right (x : I → A) : Chart A J (I ⊕ J) :=
  ⟨join (Sum.inl ∘ x) Sum.inr,fun i => ⟨Sum.inr i,rfl⟩⟩

theorem left_run (y : J → A) (f : A → B) (x : I → B) :
    (left y).run f x=join x (f ∘ y) := by funext z;cases z <;> rfl

theorem right_run (x : I → A) (f : A → B) (y : J → B) :
    (right x).run f y=join (f ∘ x) y := by funext z;cases z <;> rfl

def pair (E : Chart A I J) (D : Chart A K L) : Chart A (I ⊕ K) (J ⊕ L) where
  atPos := join (Sum.map id Sum.inl ∘ E.atPos) (Sum.map id Sum.inr ∘ D.atPos)
  covers
    | .inl i => by
      obtain ⟨j,t⟩ := E.covers i
      exact ⟨.inl j,by simp [join,t]⟩
    | .inr k => by
      obtain ⟨l,t⟩ := D.covers k
      exact ⟨.inr l,by simp [join,t]⟩

theorem pair_run (E : Chart A I J) (D : Chart A K L) (f : A → B)
    (x : I → B) (y : K → B) :
    (E.pair D).run f (join x y)=join (E.run f x) (D.run f y) := by
  funext z
  rcases z with j|l
  · simp only [run,pair,join,Sum.elim_inl,Function.comp_apply]
    cases E.atPos j <;> rfl
  · simp only [run,pair,join,Sum.elim_inr,Function.comp_apply]
    cases D.atPos l <;> rfl

end Chart

theorem Free.sub {S : (J → A) → Prop} (h : Free S) (E : Chart A I J) :
    Free (S ∘ E.read) := by
  intro l v t
  exact h _ (E.active v) (fun a => by rw [E.fill_lift];exact t a)

end
end EpsNets3D.Transversals.DHJ
